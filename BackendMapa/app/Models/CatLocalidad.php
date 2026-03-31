<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CatLocalidad extends Model
{
    protected $connection = 'cps';
    protected $table = 'cat_localidades';
    public $timestamps = false;
    protected $fillable = ['estado_id', 'clave', 'descripcion'];

    public function estado() {
        return $this->belongsTo(CatEstado::class, 'estado_id');
    }
}