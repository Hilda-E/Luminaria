<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CatMunicipio extends Model
{
    protected $connection = 'cps';
    protected $table = 'cat_municipios';
    public $timestamps = false;
    protected $fillable = ['estado_id', 'clave', 'descripcion'];

    public function estado() {
        return $this->belongsTo(CatEstado::class, 'estado_id');
    }

    public function codigosPostales() {
        return $this->hasMany(CatCodigoPostal::class, 'municipio_id');
    }
}