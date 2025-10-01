<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('quotes', function (Blueprint $table) {
            $table->id(); // bigint, autoincrement
            $table->foreignId('customer_id')->constrained()->onDelete('cascade'); // FK hacia customers
            $table->bigInteger('sede_id')->default(1); 
            $table->integer('version')->default(1);
            
            // Estado: aquí hay un detalle
            // En tu BD es USER-DEFINED TYPE (enum de Postgres).
            // En Laravel usamos enum/string para simularlo.
            $table->enum('estado', ['Borrador', 'enviada', 'aceptada', 'rechazada', 'vencida'])
                  ->default('Borrador');

            $table->string('folio')->unique(); // text en BD, lo dejamos string
            $table->string('moneda')->default('PEN'); // 'PEN'::character varying
            $table->decimal('total', 12, 2)->nullable();

            // Campos financieros
            $table->decimal('descuento_pct', 8, 2)->default(0);
            $table->decimal('impuesto_pct', 8, 2)->default(0);

            // Fechas
            $table->timestamp('fecha_envio')->nullable();
            $table->timestamp('fecha_vencimiento')->nullable();
            $table->integer('validez_dias')->default(7);

            // Otros
            $table->jsonb('condiciones')->default(DB::raw("'{}'::jsonb"));
            $table->text('notas')->nullable();
            $table->string('contacto')->nullable();
            $table->bigInteger('created_by')->nullable();

            // Timestamps
            $table->timestamps(); // created_at, updated_at
        });
    }

    public function down(): void {
        Schema::dropIfExists('quotes');
    }
};
