import React, { useEffect } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, useForm } from "@inertiajs/react";

export default function Edit({ auth, customers, quote }) {
    const { data, setData, put, processing } = useForm({
        customer_id: quote?.customer_id || "",
        customer_name: quote?.customer_name || "",
        moneda: quote?.moneda || "Soles",
        estado: quote?.estado || "Borrador",
        impuesto_pct: quote?.impuesto_pct || 0,
        descuento_pct: quote?.descuento_pct || 0,
        subtotal: 0,
        total: 0,
        lineas: quote?.lineas || [],
        updated_at: quote?.updated_at || new Date().toISOString(),
    });

    // Recalcular totales
    const recalcTotals = (newLines, imp, desc) => {
        const subtotal = newLines.reduce(
            (sum, l) => sum + parseFloat(l.total_linea || 0),
            0
        );
        let total = subtotal;
        total -= subtotal * (parseFloat(desc) / 100 || 0);
        total +=
            (subtotal - subtotal * (parseFloat(desc) / 100 || 0)) *
            (parseFloat(imp) / 100 || 0);

        setData("subtotal", subtotal.toFixed(2));
        setData("total", total.toFixed(2));
    };

    // Inicializar totales al cargar
    useEffect(() => {
        recalcTotals(data.lineas, data.impuesto_pct, data.descuento_pct);
    }, []);

    const handleLineChange = (index, field, value) => {
        const newLines = [...data.lineas];
        newLines[index][field] = value;

        const cantidad = parseFloat(newLines[index].cantidad) || 0;
        const precio = parseFloat(newLines[index].precio_unit) || 0;
        newLines[index].total_linea = (cantidad * precio).toFixed(2);

        setData("lineas", newLines);
        recalcTotals(newLines, data.impuesto_pct, data.descuento_pct);
    };

    const handleImpuestoChange = (value) => {
        setData("impuesto_pct", value);
        recalcTotals(data.lineas, value, data.descuento_pct);
    };

    const handleDescuentoChange = (value) => {
        setData("descuento_pct", value);
        recalcTotals(data.lineas, data.impuesto_pct, value);
    };

    const addLine = () => {
        const newLines = [
            ...data.lineas,
            {
                tipo: "",
                descripcion: "",
                cantidad: 1,
                precio_unit: 0,
                total_linea: 0,
            },
        ];
        setData("lineas", newLines);
        recalcTotals(newLines, data.impuesto_pct, data.descuento_pct);
    };

    const removeLine = (index) => {
        const newLines = [...data.lineas];
        newLines.splice(index, 1);
        setData("lineas", newLines);
        recalcTotals(newLines, data.impuesto_pct, data.descuento_pct);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (quote?.id) {
            put(route("cotizaciones.update", quote.id));
        }
    };

    return (
        <AuthenticatedLayout
            user={auth?.user}
            header={
                <div className="flex justify-between">
                    <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                        Editar Cotización #{quote?.id || "N/A"}
                    </h2>
                    <Link href={route("cotizaciones.index")}>Cotizaciones</Link>
                </div>
            }
        >
            <Head title={`Editar Cotización #${quote?.id || ""}`} />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* CABECERA */}
                                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium">ID Cliente</label>
                                        <input
                                            type="text"
                                            value={data.customer_id}
                                            readOnly
                                            className="mt-1 block w-full border-gray-300 rounded bg-gray-100"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium">Nombre Cliente</label>
                                        <input
                                            type="text"
                                            value={data.customer_name}
                                            readOnly
                                            className="mt-1 block w-full border-gray-300 rounded bg-gray-100"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium">Moneda</label>
                                        <select
                                            value={data.moneda}
                                            onChange={(e) => setData("moneda", e.target.value)}
                                            className="mt-1 block w-full border-gray-300 rounded"
                                        >
                                            <option value="Soles">Soles</option>
                                            <option value="Dólares">Dólares</option>
                                            <option value="Euros">Euros</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium">Estado</label>
                                        <select
                                            value={data.estado}
                                            onChange={(e) => setData("estado", e.target.value)}
                                            className="mt-1 block w-full border-gray-300 rounded"
                                        >
                                            <option value="Borrador">Borrador</option>
                                            <option value="Enviada">Enviada</option>
                                            <option value="Aceptada">Aceptada</option>
                                            <option value="Rechazada">Rechazada</option>
                                            <option value="Vencida">Vencida</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium">Última actualización</label>
                                        <input
                                            type="text"
                                            value={new Date(data.updated_at).toLocaleString()}
                                            readOnly
                                            className="mt-1 block w-full border-gray-300 rounded bg-gray-100"
                                        />
                                    </div>
                                </div>

                                {/* LÍNEAS */}
                                <div>
                                    <h3 className="text-lg font-medium mb-2">Líneas de la Cotización</h3>
                                    {data.lineas && data.lineas.length > 0 ? (
                                        data.lineas.map((line, index) => (
                                            <div
                                                key={index}
                                                className="grid grid-cols-6 gap-2 items-end mb-2"
                                            >
                                                <select
                                                    value={line.tipo}
                                                    onChange={(e) => handleLineChange(index, "tipo", e.target.value)}
                                                    className="border-gray-300 rounded"
                                                >
                                                    <option value="">Tipo</option>
                                                    <option value="Producto">Producto</option>
                                                    <option value="Servicio">Servicio</option>
                                                </select>
                                                <input
                                                    type="text"
                                                    placeholder="Descripción"
                                                    value={line.descripcion}
                                                    onChange={(e) => handleLineChange(index, "descripcion", e.target.value)}
                                                    className="border-gray-300 rounded"
                                                />
                                                <input
                                                    type="number"
                                                    placeholder="Cantidad"
                                                    value={line.cantidad}
                                                    onChange={(e) => handleLineChange(index, "cantidad", e.target.value)}
                                                    className="border-gray-300 rounded"
                                                />
                                                <input
                                                    type="number"
                                                    placeholder="Precio unit."
                                                    value={line.precio_unit}
                                                    onChange={(e) => handleLineChange(index, "precio_unit", e.target.value)}
                                                    className="border-gray-300 rounded"
                                                />
                                                <input
                                                    type="text"
                                                    disabled
                                                    value={line.total_linea}
                                                    className="border-gray-300 rounded bg-gray-100"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => removeLine(index)}
                                                    className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                                                >
                                                    X
                                                </button>
                                            </div>
                                        ))
                                    ) : (
                                        <p className="text-gray-500">No hay líneas aún.</p>
                                    )}
                                    <button
                                        type="button"
                                        onClick={addLine}
                                        className="mt-2 px-3 py-1 bg-indigo-500 text-white rounded hover:bg-indigo-600"
                                    >
                                        + Añadir línea
                                    </button>
                                </div>

                                {/* IMPUESTO Y DESCUENTO GLOBALES */}
                                <div className="grid grid-cols-2 gap-4 mt-4">
                                    <div>
                                        <label className="block text-sm font-medium">Impuesto %</label>
                                        <input
                                            type="number"
                                            value={data.impuesto_pct}
                                            onChange={(e) => handleImpuestoChange(e.target.value)}
                                            className="mt-1 block w-full border-gray-300 rounded"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium">Descuento %</label>
                                        <input
                                            type="number"
                                            value={data.descuento_pct}
                                            onChange={(e) => handleDescuentoChange(e.target.value)}
                                            className="mt-1 block w-full border-gray-300 rounded"
                                        />
                                    </div>
                                </div>

                                {/* TOTALES */}
                                <div className="mt-4">
                                    <label className="block text-sm font-medium">Subtotal</label>
                                    <input
                                        type="number"
                                        value={data.subtotal}
                                        disabled
                                        className="mt-1 block w-full border-gray-300 rounded bg-gray-100"
                                    />
                                </div>
                                <div className="mt-2">
                                    <label className="block text-sm font-medium">Total Cotización</label>
                                    <input
                                        type="number"
                                        value={data.total}
                                        disabled
                                        className="mt-1 block w-full border-gray-300 rounded bg-gray-100"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
                                >
                                    Guardar Cambios
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
