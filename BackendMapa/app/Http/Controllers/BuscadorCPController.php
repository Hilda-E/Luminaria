<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\CatColonia;
use App\Models\PoligonoCP;

class BuscadorCPController extends Controller
{
    public function index(Request $request)
    {
        $query = $request->input('q', '');

        $colonias = CatColonia::with(['codigoPostal.localidad', 'codigoPostal.estado', 'codigoPostal.municipio'])
            ->where('nombre_del_asentamiento', 'like', "%$query%")
            ->orWhereHas('codigoPostal', function($q) use ($query) {
                $q->whereRaw('CAST(codigo_postal AS CHAR) LIKE ?', ["$query%"]);
            })
            ->limit(50)
            ->get();

        $result = [];

        foreach ($colonias as $c) {
            $cp = $c->codigoPostal;

            if (!$cp) continue;

            // Cargar relaciones
            $estado = $cp->estado;
            $municipio = $cp->municipio;
            $localidad = $cp->localidad;

            $poligono = PoligonoCP::where('codigo_postal_id', $cp->id)
                ->selectRaw('ST_AsGeoJSON(geometry) as geometry')
                ->first();

            $result[] = [
                'd_codigo' => $cp->codigo_postal,
                'd_localidad' => $localidad ? $localidad->descripcion : '',
                'd_asenta' => $c->nombre_del_asentamiento,
                'd_estado' => $estado ? $estado->nombre_del_estado : '',
                'D_mnpio' => $municipio ? $municipio->descripcion : '',
                'geometry' => $poligono ? json_decode($poligono->geometry) : null
            ];
        }

        return response()->json([
            'NewDataSet' => [
                'table' => $result
            ]
        ]);
    }
}