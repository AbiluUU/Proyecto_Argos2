//Creamos la estructura del componente -reutilizamos código con el componente del dasboard,login
import React from 'react'
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head,Link, useForm} from '@inertiajs/react';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import { Transition } from '@headlessui/react';

const Edit = ({auth, customer}) => {
    const initialValues = {
        type: customer.type,          // 'Persona' o 'Empresa'
        identifier:customer.identifier,    // DNI (8) o RUC (11)
        name:customer.name,          // nombres o razón social
        email: customer.email,         // puede quedar vacío
        phone:customer.phone,         // puede quedar vacío
        address:customer.address,       // puede quedar vacío
    };

    const {data, errors, setData, put, recentlySuccessful}=useForm(initialValues);
    const submit = (e) =>{
        e.preventDefault();
        put(route('customer.update' ,customer))
    }
    return (
        <AuthenticatedLayout
                user={auth.user}
                header={

                    <div className="flex justify-between">
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Actualizar Clientes
                    </h2>
                    <Link href={route('customer.index')}>
                    Clientes
                    </Link>
                    
                    </div>
                }
            >
                <Head title="Dashboard" />

                <div className="py-12">
                    <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                        <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                            <div className="p-6 text-gray-900">
                                <form onSubmit={submit} className="space-y-6">
                                    <Transition
                                                            show={recentlySuccessful}
                                                            enter="transition ease-in-out"
                                                            enterFrom="opacity-0"
                                                            leave="transition ease-in-out"
                                                            leaveTo="opacity-0"
                                                        >
                                                            <p className="text-sm text-green-600 text-center">
                                                                Usuario Actualizado.
                                                            </p>
                                                        </Transition>
                                    <div>
                                    <InputLabel htmlFor="type" value="Tipo de Cliente" />

                                    <select
                                        id="type"
                                        name="type"
                                        value={data.type}
                                        className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                                        onChange={(e) => setData("type", e.target.value)}
                                    >
                                        <option value="">Seleccione</option>
                                        <option value="Persona">Persona</option>
                                        <option value="Empresa">Empresa</option>
                                    </select>

                                    <InputError message={errors.type} className="mt-2" />
                                    </div>

                                    {/* IDENTIFIER */}
                                    <div>
                                    <InputLabel htmlFor="identifier" value="Identificador (DNI o RUC)" />

                                    <TextInput
                                        id="identifier"
                                        type="text"
                                        name="identifier"
                                        
                                        value={data.identifier}
                                        className="mt-1 block w-full"
                                        autoComplete="off"
                                        onChange={(e) => setData("identifier", e.target.value)}
                                    />

                                    <InputError message={errors.identifier} className="mt-2" />
                                    </div>


                                    {/* NAME */}
                                    <div>
                                    <InputLabel htmlFor="name" value="Nombre o Razón Social" />

                                    <TextInput
                                        id="name"
                                        type="text"
                                        name="name"
                                        value={data.name}
                                        className="mt-1 block w-full"
                                        autoComplete="name"
                                        onChange={(e) => setData("name", e.target.value)}
                                    />

                                    <InputError message={errors.name} className="mt-2" />
                                    </div>

                                    
                                    {/* EMAIL */}
                                    <div>
                                    <InputLabel htmlFor="email" value="Email" />

                                    <TextInput
                                        id="email"
                                        type="email"
                                        name="email"
                                        value={data.email}
                                        className="mt-1 block w-full"
                                        autoComplete="email"
                                        onChange={(e) => setData("email", e.target.value)}
                                    />

                                    <InputError message={errors.email} className="mt-2" />
                                    </div>


                                    {/* PHONE */}
                                    <div>
                                    <InputLabel htmlFor="phone" value="Teléfono" />

                                    <TextInput
                                        id="phone"
                                        type="text"
                                        name="phone"
                                        placeholder="+51903362428"
                                        value={data.phone}
                                        className="mt-1 block w-full"
                                        autoComplete="tel"
                                        onChange={(e) => setData("phone", e.target.value)}
                                    />

                                    <InputError message={errors.phone} className="mt-2" />
                                    </div>

                                    {/* ADDRESS */}
                                    <div>
                                    <InputLabel htmlFor="address" value="Dirección" />

                                    <TextInput
                                        id="address"
                                        type="text"
                                        name="address"
                                        value={data.address}
                                        className="mt-1 block w-full"
                                        autoComplete="street-address"
                                        onChange={(e) => setData("address", e.target.value)}
                                    />
                                    <InputError message={errors.address} className="mt-2" />
                                    </div>
                                    <div className="flex justify-center">
                                        <PrimaryButton>
                                        Actualizar Cliente
                                        </PrimaryButton>
                                    </div>

                                </form>
                            </div>
                        </div>
                    </div>
                </div>
        </AuthenticatedLayout>
    )
}

export default Edit;