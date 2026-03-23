<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Zona;

class ZonaController extends Controller
{
    public function index()
    {
        return Zona::with('ubicaciones')->get();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'nombre' => 'nullable|string',
            'color' => 'nullable|string',
            'geojson' => 'required|array'
        ]);

        $zona = Zona::create($data);

        return response()->json($zona, 201);
    }

    public function destroy($id){
        $zona = Zona::findOrFail($id);
        $zona->delete();

        return response()->json(['message'=>'Zona eliminada']);
    }

    public function update(Request $request,$id) {
        $zona = Zona::findOrFail($id);

        $zona->update([
            'nombre'=>$request->nombre,
            'color'=>$request->color,
            'geojson'=>$request->geojson
        ]);

        return response()->json($zona);
    }
}