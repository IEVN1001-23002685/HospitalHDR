<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Servicio extends Model
{
    protected $table = 'servicios';

    protected $fillable = ['nombre', 'precio', 'imagen', 'descripcion'];

    protected $casts = [
        'precio' => 'decimal:2',
    ];

    public function estudios(): BelongsToMany
    {
        return $this->belongsToMany(Estudio::class, 'servicio_estudio', 'servicio_id', 'estudio_id');
    }
}
