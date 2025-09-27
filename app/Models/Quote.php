<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Quote extends Model
{
    protected $table = 'quotes';
    
    protected $fillable = [
        'customer_id',
        'folio',
        'estado',
    ];

    public function items()
    {
        return $this->hasMany(QuoteItem::class);
    }

    protected $casts = [
        'condiciones' => 'array',
    ];

    public function lines()
    {
        return $this->hasMany(QuoteLine::class);
    }

    public function customer()
    {
        return $this->belongsTo(Customer::class, 'customer_id');
    }
    
    protected $appends = ['cliente'];

    public function getClienteAttribute()
    {
            // usa el campo real de la BD
        return $this->attributes['name'] ?? $this->attributes['customer_id'] ?? '';
    }
}
