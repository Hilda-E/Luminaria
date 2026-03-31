<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CatCodigoPostal extends Model
{
    protected $connection = 'cps';
    protected $table = 'cat_codigos_postales';
    public $timestamps = false;

    protected $fillable = [
        'estado_id',
        'municipio_id',
        'localidad_id',
        'codigo_postal'
    ];

    public function estado() {
        return $this->belongsTo(CatEstado::class, 'estado_id');
    }

    public function municipio() {
        return $this->belongsTo(CatMunicipio::class, 'municipio_id');
    }

    public function localidad() {
        return $this->belongsTo(CatLocalidad::class, 'localidad_id');
    }

    public function colonias() {
        return $this->hasMany(CatColonia::class, 'codigo_postal_id');
    }

    public function poligono() {
        return $this->hasOne(PoligonoCP::class, 'codigo_postal_id');
    }
}