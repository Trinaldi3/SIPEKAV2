<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PemanenController;
use App\Http\Controllers\PanenController;
use App\Http\Controllers\GajiController;
use App\Http\Controllers\AuthController;

// --- RUTE AUTENTIKASI ---
Route::post('/login', [AuthController::class, 'login']);
Route::middleware('auth:sanctum')->post('/logout', [AuthController::class, 'logout']);

// --- RUTE API PEMANEN ---
Route::apiResource('pemanen', PemanenController::class);

// --- RUTE API PANEN ---
Route::apiResource('panen', PanenController::class);

// Endpoint kustom untuk update status pembayaran panen
Route::put('/panen/{id_panen}/status', [PanenController::class, 'updateStatus']);

// Endpoint kustom untuk mengambil rincian premi berdasarkan ID Pemanen
Route::get('/panen/pemanen/{id_pemanen}', [PanenController::class, 'getRincianByPemanen']);

// --- RUTE API GAJI / VALIDASI ---
Route::get('/gaji', [GajiController::class, 'index']);
Route::post('/gaji', [GajiController::class, 'store']);

// Endpoint untuk mengecek validasi/tanda tangan per ID panen
Route::get('/gaji/panen/{id_panen}', [GajiController::class, 'show']);
