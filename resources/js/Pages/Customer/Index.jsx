//Creamos la estructura del componente -reutilizamos código con el componente del dasboard
import React from 'react'
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head,Link} from '@inertiajs/react';
const Index = ({auth, customers}) => {
  return (
    <AuthenticatedLayout
            user={auth.user}
            header={

                <div className="flex justify-between">
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Clientes
                </h2>
                <Link href={route('customer.create')}>
                Crear Cliente
                </Link>
                
                </div>
            }
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            <div className="relative overflow-x-auto">
                                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                                        <tr>
                                            <th scope="col" className="px-6 py-3">
                                                Tipo de Cliente
                                            </th>
                                            <th scope="col" className="px-6 py-3">
                                                Identificador
                                            </th>
                                            <th scope="col" className="px-6 py-3">
                                                Nombre
                                            </th>
                                            <th scope="col" className="px-6 py-3">
                                                correo
                                            </th>
                                             <th scope="col" className="px-6 py-3">
                                                Teléfono
                                            </th>
                                             <th scope="col" className="px-6 py-3">
                                                Dirección
                                            </th>
                                            <th scope="col" className="px-6 py-3">
                                                Acciones
                                            </th>
                                            
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {customers.map((customer) => (
                                            <tr key={customer.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                                                <th
                                                scope="row"
                                                className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                                                >
                                                {customer.name}
                                                </th>
                                                <td className="px-6 py-4">{customer.type}</td>
                                                <td className="px-6 py-4">{customer.identifier}</td>
                                                <td className="px-6 py-4">{customer.email}</td>
                                                <td className="px-6 py-4">{customer.phone}</td>
                                                <td className="px-6 py-4">{customer.address}</td>
                                                <td>
                                                    <div className="space-x-5">
                                                         <Link href={route('customer.edit', [customer])}>
                                                              Editar
                                                         </Link>
                                                         <Link
                                                             href={route('customer.destroy',[customer])}
                                                             method="delete"
                                                         >
                                                              Eliminar
                                                         </Link>
                                                    </div>
                                                </td>
                                            </tr>
                                            ))}
                                    </tbody>
                                </table>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
  )
}

export default Index