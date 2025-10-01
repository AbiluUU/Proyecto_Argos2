<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        //Schema::create('quote_lines', function (Blueprint $table) {
            //$table->id();
            //$table->foreignId('quote_id')->constrained('quotes')->onDelete('cascade');
            //$table->enum('tipo', ['producto', 'servicio'])->default('producto');
            //$table->string('descripcion');
            //$table->integer('cantidad');
            //$table->decimal('precio_unit', 12, 2);
            //$table->timestamps();
        //});
    }

    public function down(): void {
       // Schema::dropIfExists('quote_lines');
    }
};
