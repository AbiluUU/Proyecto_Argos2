<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class QuoteLine extends Model
{

    protected $fillable = [
        'quote_id',
        'tipo',
        'descripcion',
        'cantidad',
        'precio_unit',
        'total_linea'
    ];

    // Una línea pertenece a una cotización
    public function quote()
    {
        return $this->belongsTo(Quote::class);
    }
}
