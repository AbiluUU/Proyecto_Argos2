import React, { useState } from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

export default function Index({ auth, cotizaciones }) {
    const { delete: destroy } = useForm();
    const [showModal, setShowModal] = useState(false);
    const [cotizacionSeleccionada, setCotizacionSeleccionada] = useState(null);

    const handleDelete = (id) => {
        if (confirm("¿Seguro que deseas eliminar esta cotización?")) {
            destroy(route("cotizaciones.destroy", id));
        }
    };

    const handleView = (cot) => {
        setCotizacionSeleccionada(cot);
        setShowModal(true);
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex justify-between">
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Listado de Cotizaciones
                    </h2>
                    <Link
                        href={route("cotizaciones.create")}
                        className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
                    >
                        + Nueva Cotización
                    </Link>
                </div>
            }
        >
            <Head title="Cotizaciones" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            <div className="relative overflow-x-auto">
                                <table className="w-full text-sm text-left rtl:text-right text-gray-500">
                                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3">Folio</th>
                                            <th className="px-6 py-3">Cliente</th>
                                            <th className="px-6 py-3">RUC</th>
                                            <th className="px-6 py-3">Teléfono</th>
                                            <th className="px-6 py-3">Estado</th>
                                            <th className="px-6 py-3">Acciones</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {cotizaciones.length > 0 ? (
                                            cotizaciones.map((cotizacion) => (
                                                <tr key={cotizacion.id} className="bg-white border-b hover:bg-gray-50">
                                                    <td className="px-6 py-4">{cotizacion.folio}</td>
                                                    <td className="px-6 py-4">{cotizacion.cliente}</td>
                                                    <td className="px-6 py-4">{cotizacion.ruc || "-"}</td>
                                                    <td className="px-6 py-4">{cotizacion.telefono || '-'}</td>
                                                    <td className="px-6 py-4">
                                                        <span
                                                            className={`px-2 py-1 text-xs rounded ${
                                                                cotizacion.estado === "Aceptada"
                                                                    ? "bg-green-200 text-green-800"
                                                                    : cotizacion.estado === "Rechazada"
                                                                    ? "bg-red-200 text-red-800"
                                                                    : "bg-yellow-200 text-yellow-800"
                                                            }`}
                                                        >
                                                            {cotizacion.estado}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 space-x-2">
                                                        <button
                                                            onClick={() => handleView(cotizacion)}
                                                        >
                                                            Ver
                                                        </button>
                                                        <Link
                                                            href={route("cotizaciones.edit", cotizacion.id)}
                                                        >
                                                            Editar
                                                        </Link>
                                                        <button
                                                            onClick={() => handleDelete(cotizacion.id)}
                                                        >
                                                            Eliminar
                                                        </button>
                                                        <a
                                                            href={route("cotizaciones.pdf", cotizacion.id)}
                                                            target="_blank"
                                                        >
                                                            PDF
                                                        </a>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td
                                                    colSpan="6"
                                                >
                                                    No hay cotizaciones registradas.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {showModal && cotizacionSeleccionada && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                    <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg">
                        <h2 className="text-xl font-bold mb-4">
                            Detalle de Cotización
                        </h2>
                        <p>
                            <b>ID:</b> {cotizacionSeleccionada.id}
                        </p>
                        <p>
                            <b>Cliente:</b> {cotizacionSeleccionada.cliente}
                        </p>
                        <p>
                            <b>RUC:</b> {cotizacionSeleccionada.ruc || "-"}
                        </p>
                        <p>
                            <b>Total:</b> S/ {cotizacionSeleccionada.total}
                        </p>
                        <p>
                            <b>Estado:</b> {cotizacionSeleccionada.estado}
                        </p>

                        <button
                            onClick={() => setShowModal(false)}
                            className="mt-4 bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-800"
                        >
                            Cerrar
                        </button>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}
