<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CatEstado extends Model
{
    protected $connection = 'cps';
    protected $table = 'cat_estados';
    public $timestamps = false;
    protected $fillable = ['pais_id', 'clave', 'nombre_del_estado'];

    public function pais() {
        return $this->belongsTo(CatPais::class, 'pais_id');
    }

    public function municipios() {
        return $this->hasMany(CatMunicipio::class, 'estado_id');
    }

    public function codigosPostales() {
        return $this->hasMany(CatCodigoPostal::class, 'estado_id');
    }
}