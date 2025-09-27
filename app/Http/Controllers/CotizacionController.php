<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Quote;
use App\Models\Customer;
use App\Models\Cotizacion;
use App\Models\QuoteLine;

use DB;

class CotizacionController extends Controller
{
    // Listado de cotizaciones
    public function index()
    {
        $cotizaciones = Quote::with(['customer'])->get();

        return Inertia::render('Cotizaciones/Index', [
            'cotizaciones' => $cotizaciones
        ]);
    }

    // Crear cotización
    public function create()
    {
        $customers = Customer::orderBy('name', 'asc')->get();
        return Inertia::render('Cotizaciones/Create', compact('customers'));
    }

    // Guardar cotización nueva
    public function store(Request $request)
    {
        $request->validate([
            'customer_id' => 'nullable|exists:customers,id',
            'name' => 'nullable|string|max:255',
            'type' => 'nullable|string',
            'identifier' => 'nullable|string',
            'email' => 'nullable|email',
            'phone' => 'nullable|string',
            'address' => 'nullable|string',
            'items' => 'required|array|min:1',
            'items.*.descripcion' => 'required|string',
            'items.*.precio' => 'required|numeric',
            'items.*.cantidad' => 'required|integer',
        ]);

        return DB::transaction(function () use ($request) {
            $customer_id = $request->customer_id;
            if (!$customer_id) {
                $customer = Customer::create([
                    'name' => $request->name,
                    'type' => $request->type,
                    'identifier' => $request->identifier,
                    'email' => $request->email,
                    'phone' => $request->phone,
                    'address' => $request->address,
                ]);
                $customer_id = $customer->id;
            }

            $lastQuote = Quote::latest('id')->first();
            $nextId = $lastQuote ? $lastQuote->id + 1 : 1;
            $folio = 'COT-' . date('Y') . '-' . str_pad($nextId, 4, '0', STR_PAD_LEFT);

            $quote = Quote::create([
                'customer_id' => $customer_id,
                'folio' => $folio,
                'estado' => 'Borrador',
            ]);

            foreach ($request->items as $item) {
                QuoteLine::create([
                    'quote_id' => $quote->id,
                    'tipo' => $item['tipo'],
                    'descripcion' => $item['descripcion'],
                    'precio_unit' => $item['precio'],
                    'cantidad' => $item['cantidad'],
                ]);
            }

            return redirect()->route('cotizaciones.index')
                ->with('success', 'Cotización creada correctamente.');
        });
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
    public function edit($id)
    {
        $cotizacion = Quote::with(['lines', 'customer'])->findOrFail($id);

        return inertia('Cotizaciones/Edit', [
            'cotizacion' => $cotizacion
        ]);
    }

    // Actualizar cotización (guardar cambios)
    public function update(Request $request, $id)
    {

        $validated = $request->validate([
            'customer_id' => 'required|exists:customers,id',
            'fecha' => 'required|date',
            'estado' => 'required|in:pendiente,aceptada,rechazada',
            'lines' => 'required|array|min:1',
            'lines.*.tipo' => 'required|string|in:producto,servicio', // 👈 agregar validación de tipo
            'lines.*.descripcion' => 'required|string',
            'lines.*.cantidad' => 'required|numeric|min:1',
            'lines.*.precio_unit' => 'required|numeric|min:0',
        ]);

        // Actualizar cotización
        $cotizacion->update([
            'customer_id' => $request->customer_id,
            'fecha' => $request->fecha,
            'estado' => $request->estado,
            'total' => $request->total,
        ]);

        // Eliminar líneas viejas y guardar nuevas
        $cotizacion->lines()->delete();
        foreach ($request->lines as $line) {
            $cotizacion->lines()->create($line);
        }

        // Redirigir con mensaje
        return redirect()->route('cotizaciones.index')
            ->with('success', 'Cotización actualizada correctamente ✅');
    }

    // Eliminar cotización
    public function destroy($id)
    {
        $quote = Quote::findOrFail($id);
        $quote->lines()->delete();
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
