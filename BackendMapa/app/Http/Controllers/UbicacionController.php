<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Ubicacion;

class UbicacionController extends Controller
{
    public function index()
    {
        return Ubicacion::with('zona')->get();
    }

    public function store(Request $request)
    {
        return Ubicacion::create([
            'nombre' => $request->nombre,
            'descripcion' => $request->descripcion,
            'latitud' => $request->latitud,
            'longitud' => $request->longitud,
            'estado' => $request->estado ?? 'activo',
            'zona_id' => $request->zona_id 
        ]);
    }

    public function show($id)
    {
        return Ubicacion::with('zona')->findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $ubicacion = Ubicacion::findOrFail($id);

        $ubicacion->update([
            'nombre' => $request->nombre,
            'descripcion' => $request->descripcion,
            'latitud' => $request->latitud,
            'longitud' => $request->longitud,
            'estado' => $request->estado,
            'zona_id' => $request->zona_id
        ]);

        return Ubicacion::with('zona')->find($id);
    }

    public function destroy($id)
    {
        Ubicacion::destroy($id);
        return ["mensaje"=>"Ubicación eliminada"];
    }

    
public function asignarZona(Request $request, $id)
{
    $ubicacion = Ubicacion::findOrFail($id);

    $ubicacion->zona_id = $request->zona_id;
    $ubicacion->save();

    return Ubicacion::with('zona')->find($id);
}
}