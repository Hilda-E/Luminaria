<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PoligonoCP extends Model
{
    protected $connection = 'cps';
    protected $table = 'poligonos_cp';
    public $timestamps = false;
    protected $fillable = ['codigo_postal_id', 'geometry'];

    public function codigoPostal() {
        return $this->belongsTo(CatCodigoPostal::class, 'codigo_postal_id');
    }
}