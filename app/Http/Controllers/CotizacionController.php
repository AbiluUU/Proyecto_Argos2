<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Quote;
use App\Models\Customer;
use App\Models\QuoteLine;

use DB;

class CotizacionController extends Controller
{
    // Listado de cotizaciones
    // CotizacionController.php
    public function index()
    {
        $cotizaciones = Quote::with('customer')->get(); // con relaciones
        return Inertia::render('Cotizaciones/Index', [
                'user' => auth()->user(), // para el layout
            'cotizaciones' => $cotizaciones->map(function ($q) {
                return [
                    'id' => $q->id,
                    'folio' => $q->folio, // <-- Folio para mostrar en la tabla
                    'cliente' => $q->customer->name ?? 'Sin cliente',
                    'ruc' => $q->customer->identifier ?? null,
                    'telefono' => $q->customer->phone,
                    'estado' => $q->estado,
                ];
            }),
        ]);
    }

    // Crear cotización
    public function create()
    {
        $customers = Customer::all(['id','name']); 

        return Inertia::render('Cotizaciones/Create', [
            'user' => auth()->user(),
            'customers' => $customers,
        ]);
    }

    // Guardar cotización nueva
    public function store(Request $request)
    {
        $validated = $request->validate([
            'customer_id' => 'required|exists:customers,id',
            'moneda' => 'required|string',
            'impuesto_pct' => 'nullable|numeric',
            'descuento_pct' => 'nullable|numeric',
            'total' => 'nullable|numeric',
            'lineas' => 'required|array|min:1',
            'lineas.*.tipo' => 'required|string',
            'lineas.*.descripcion' => 'required|string',
            'lineas.*.cantidad' => 'required|numeric|min:1',
            'lineas.*.precio_unit' => 'required|numeric|min:0',
        ]);

        $lastQuote = \App\Models\Quote::latest('id')->first();
        $year = date('Y');
        $nextNumber = $lastQuote && preg_match('/\d{4}$/', $lastQuote->folio)
            ? ((int)substr($lastQuote->folio, -4) + 1)
            : 1;

        $folio = 'COT-' . $year . '-' . str_pad($nextNumber, 4, '0', STR_PAD_LEFT);

        // Calcular subtotal
        $subtotal = collect($validated['lineas'])->reduce(function ($carry, $item) {
            return $carry + ($item['cantidad'] * $item['precio_unit']);
        }, 0);

        // Descuento global
        $descuento = $validated['descuento_pct'] ?? 0;
        $subtotalDescuento = $subtotal - ($subtotal * $descuento / 100);

        // Impuesto global
        $impuesto = $validated['impuesto_pct'] ?? 0;
        $total = $subtotalDescuento + ($subtotalDescuento * $impuesto / 100);

        // Crear cotización
        $quote = Quote::create([
            'customer_id' => $validated['customer_id'],
            'folio' => $folio,
            'estado' => 'Borrador',
            'moneda' => $validated['moneda'],
            'impuesto_pct' => $validated['impuesto_pct'],
            'descuento_pct' => $validated['descuento_pct'],
            'total'=> $validated['total'] ?? 0,
            'created_at' => now(), // tu fecha
        ]);

        foreach ($validated['lineas'] as $linea) {
            $quote->lineas()->create([
                'tipo' => $linea['tipo'],
                'descripcion' => $linea['descripcion'],
                'cantidad' => $linea['cantidad'],
                'precio_unit' => $linea['precio_unit'],
                'total_linea' => $linea['cantidad'] * $linea['precio_unit'],
            ]);
        }

        return redirect()->route('cotizaciones.index')
            ->with('success', 'Cotización creada correctamente.');
    }

    // Ver cotización individual
    public function show($id)
    {
        $cotizacion = Quote::with(['detalles', 'customer'])->findOrFail($id);

        return Inertia::render('Cotizaciones/Show', [
            'cotizacion' => $cotizacion
        ]);
    }

    // Editar cotización (mostrar formulario)
    public function edit(Quote $quote)
    {
        $quote->load('lineas', 'customer'); // trae las relaciones

        return Inertia::render('Cotizaciones/Edit', [
            'customers' => Customer::all(['id','name']),
            'quote' => [
                'id' => $quote->id,
                'customer_id' => $quote->customer_id,
                'customer_name' => $quote->customer->name ?? '',
                'moneda' => $quote->moneda,
                'impuesto_pct' => $quote->impuesto_pct,
                'descuento_pct' => $quote->descuento_pct,
                'total' => $quote->total,
                'updated_at' => $quote->updated_at,
                'lineas' => $quote->lineas->map(function($l){
                    return [
                        'id' => $l->id,
                        'tipo' => $l->tipo,
                        'descripcion' => $l->descripcion,
                        'cantidad' => $l->cantidad,
                        'precio_unit' => $l->precio_unit,
                        'total_linea' => $l->total_linea,
                    ];
                }),
            ],
        ]);
    }

    // Actualizar cotización (guardar cambios)
    public function update(Request $request, $id)
    {
        $validated = $request->validate([
            'customer_id' => 'required|exists:customers,id',
            'fecha' => 'required|date',
            'estado' => 'required|in:pendiente,enviada,aceptada,rechazada,vencida',
            'moneda' => 'required|string',
            'impuesto_pct' => 'nullable|numeric',
            'descuento_pct' => 'nullable|numeric',
            'lineas' => 'required|array|min:1',
            'lineas.*.tipo' => 'required|string|in:producto,servicio', // 👈 agregar validación de tipo
            'lineas.*.descripcion' => 'required|string',
            'lineas.*.cantidad' => 'required|numeric|min:1',
            'lineas.*.precio_unit' => 'required|numeric|min:0',
        ]);

        // Calcular totales automáticamente
        $subtotal = collect($validated['lineas'])->sum(function($l){
            return $l['cantidad'] * $l['precio_unit'];
        });

        $descuento = $validated['descuento_pct'] ?? 0;
        $subtotalDescuento = $subtotal - ($subtotal * $descuento / 100);

        $impuesto = $validated['impuesto_pct'] ?? 0;
        $total = $subtotalDescuento + ($subtotalDescuento * $impuesto / 100);

        // Actualizar cotización
        $quote->update([
            'customer_id' => $validated['customer_id'],
            'estado' => $validated['estado'],
            'moneda' => $validated['moneda'],
            'impuesto_pct' => $impuesto,
            'descuento_pct' => $descuento,
            'total' => $total,
            'updated_at' => now(),
        ]);

        // Reemplazar líneas
        $quote->lineas()->delete();

        foreach ($validated['lineas'] as $line) {
            $quote->lineas()->create([
                'tipo' => $line['tipo'],
                'descripcion' => $line['descripcion'],
                'cantidad' => $line['cantidad'],
                'precio_unit' => $line['precio_unit'],
                'total_linea' => $line['cantidad'] * $line['precio_unit'],
            ]);
        }

        // Redirigir con mensaje
        return redirect()->route('cotizaciones.index')
            ->with('success', 'Cotización actualizada correctamente ✅');
    }

    // Eliminar cotización
    public function destroy($id)
    {
        $quote = Quote::findOrFail($id);
        $quote->delete();
        return redirect()->route('cotizaciones.index')
            ->with('success', 'Cotización eliminada correctamente.');
    }

    // Generar PDF de cotización
    public function generarPDF($id)
    {
        $cotizacion = Quote::with('customer', 'lines')->findOrFail($id);
        $pdf = \PDF::loadView('cotizaciones.pdf', compact('cotizacion'));
        return $pdf->download('cotizacion_' . $cotizacion->folio . '.pdf');
    }
}
