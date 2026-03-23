<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ZonaController;
use App\Http\Controllers\UbicacionController;

Route::get('/zonas', [ZonaController::class, 'index']);
Route::post('/zonas', [ZonaController::class, 'store']);
Route::put('/zonas/{id}', [ZonaController::class, 'update']);
Route::delete('/zonas/{id}', [ZonaController::class, 'destroy']);



Route::apiResource('ubicaciones', UbicacionController::class);

Route::put('/ubicaciones/{id}/asignar-zona', [UbicacionController::class, 'asignarZona']);