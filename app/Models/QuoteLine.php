<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class QuoteLine extends Model
{
    protected $table = 'quote_lines';

    protected $fillable = [
        'quote_id',
        'tipo',
        'descripcion',
        'precio_unit',
        'cantidad',
    ];

    // Una línea pertenece a una cotización
    public function quote()
    {
        return $this->belongsTo(Quote::class, 'quote_id');
    }
}
