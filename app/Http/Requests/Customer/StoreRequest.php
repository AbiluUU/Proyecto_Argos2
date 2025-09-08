<?php

namespace App\Http\Requests\Customer;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rule;

class StoreRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return Auth::check();
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'type' => 'required|in:Persona,Empresa',
            'identifier' => [
                'required',
                'string',
                Rule::when($this->type === 'Persona', 'size:8', 'size:11'), // 8 caracteres para Persona, 11 para Empresa
                'regex:/^\d+$/', // Solo dígitos (DNI o RUC)
                Rule::unique('argos.customers', 'identifier'), // Unicidad en la tabla argos.customers
            ],
            'name' => 'required|string|max:150',
            'email' => 'nullable|email|max:120',
            'phone' => 'nullable|string|max:20',
            'address' => 'nullable|string|max:200',
        ];
    }

    /**
     * Get custom error messages for validation rules.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'type.in' => 'El tipo debe ser "Persona" o "Empresa".',
            'identifier.size' => $this->type === 'Persona'
            ? 'El DNI debe tener exactamente 8 dígitos.'
            : 'El RUC debe tener exactamente 11 dígitos.',
            'identifier.regex' => 'El identificador debe contener solo dígitos.',
            'identifier.unique' => 'El identificador ya está registrado.',
            'name.required' => 'El nombre es obligatorio.',
            'name.max' => 'El nombre no puede exceder los 150 caracteres.',
            'email.email' => 'El correo electrónico debe ser válido.',
            'email.max' => 'El correo electrónico no puede exceder los 120 caracteres.',
            'phone.max' => 'El teléfono no puede exceder los 20 caracteres.',
            'address.max' => 'La dirección no puede exceder los 200 caracteres.',
        ];
    }
}