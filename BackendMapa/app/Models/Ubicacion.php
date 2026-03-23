<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Ubicacion extends Model
{
    protected $table = 'ubicacions';

    protected $fillable = [
        'nombre',
        'descripcion',
        'latitud',
        'longitud',
        'estado',
        'zona_id'
    ];
        public function zona()
    {
        return $this->belongsTo(Zona::class);
    }

}