<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Quote extends Model
{
    protected $table = 'quotes';
    protected $primaryKey = 'id'; // default
    public $incrementing = true;
    protected $keyType = 'int';
    
    protected $fillable = [
        'customer_id',
        'folio',
        'estado',
        'moneda',
        'impuesto_pct',
        'descuento_pct',
        'total',
        'created_at',
        'updated_at'
    ];

    public function items()
    {
        return $this->hasMany(QuoteItem::class);
    }

    protected $casts = [
        'condiciones' => 'array',
    ];

    public function lineas()
    {
        return $this->hasMany(QuoteLine::class, 'quote_id');
    }

    public function customer()
    {
        return $this->belongsTo(Customer::class, 'customer_id');
    }
    
    protected $appends = ['cliente'];
}
