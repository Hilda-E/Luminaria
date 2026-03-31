<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CatColonia extends Model
{
    protected $connection = 'cps';
    protected $table = 'cat_colonias';
    public $timestamps = false;
    protected $fillable = ['codigo_postal_id', 'clave', 'nombre_del_asentamiento'];

    public function codigoPostal() {
        return $this->belongsTo(CatCodigoPostal::class, 'codigo_postal_id');
    }
}