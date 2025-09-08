<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('customers', function (Blueprint $table) {
             $table->id();
             $table->enum('type', ['Persona', 'Empresa']); // tipoCliente
             $table->string('identifier', 20)->unique();   // DNI (8) o RUC (11)
             $table->string('name', 150);                  // nombres o razón social
             $table->string('email', 120)->nullable();
             $table->string('phone', 20)->nullable();
             $table->string('address', 200)->nullable();
             $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('customers');
    }
};
