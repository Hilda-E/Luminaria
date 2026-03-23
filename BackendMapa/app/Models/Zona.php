<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Zona extends Model
{
    protected $table = 'zonas';

    protected $fillable = [
        'nombre',
        'color',
        'geojson'
    ];

    protected $casts = [
        'geojson' => 'array',
        'color' => 'string'
    ];
    public function ubicaciones()
    {
        return $this->hasMany(Ubicacion::class);
    }
}