<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class CategoriaEspecialidad extends Model
{
    protected $table = 'categorias_especialidad';

    protected $fillable = ['nombre'];

    public function especialidades(): HasMany
    {
        return $this->hasMany(Especialidad::class, 'categoria_id');
    }
}
