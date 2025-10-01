// resources/js/Pages/Cotizaciones/Show.jsx
import React from 'react';

export default function Show({ cotizacion }) {
  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Cotización {cotizacion.folio}</h1>
      <p><strong>Cliente:</strong> {cotizacion.customer?.name}</p>
      <p><strong>Estado:</strong> {cotizacion.estado}</p>
      <p><strong>Fecha:</strong> {cotizacion.fecha}</p>
      <p><strong>Total:</strong> {cotizacion.total}</p>

      <h2 className="font-bold mt-4">Líneas</h2>
      <table className="w-full mt-2 border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-1">Tipo</th>
            <th className="border p-1">Descripción</th>
            <th className="border p-1">Cantidad</th>
            <th className="border p-1">Precio Unit</th>
          </tr>
        </thead>
        <tbody>
          {cotizacion.lines.map(line => (
            <tr key={line.id}>
              <td className="border p-1">{line.tipo}</td>
              <td className="border p-1">{line.descripcion}</td>
              <td className="border p-1">{line.cantidad}</td>
              <td className="border p-1">{line.total_line}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
