<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CatPais extends Model
{
    protected $connection = 'cps';
    protected $table = 'cat_paises';
    public $timestamps = false;
    protected $fillable = ['clave', 'descripcion'];

    public function estados() {
        return $this->hasMany(CatEstado::class, 'pais_id');
    }
}