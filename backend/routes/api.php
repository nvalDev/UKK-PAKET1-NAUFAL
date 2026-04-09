<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\KategoriController;
use App\Http\Controllers\AlatController;
use App\Http\Controllers\PeminjamanController;
use App\Http\Controllers\PengembalianController;
use App\Http\Controllers\LogAktivitasController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes - Sistem Peminjaman Alat
|--------------------------------------------------------------------------
*/

// ─── Public Routes (tanpa login) ───────────────────────────────────────────
Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);

// ─── Protected Routes (harus login) ────────────────────────────────────────
Route::middleware(['auth.json'])->group(function () {

    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    // Log Aktivitas
    Route::get('/log-aktivitas', [LogAktivitasController::class, 'index']);
    Route::get('/log-aktivitas/{id}', [LogAktivitasController::class, 'show']);

    // ─── Katalog Alat & Kategori (semua role bisa lihat) ──────────────────
    Route::get('/kategori', [KategoriController::class, 'index']);
    Route::get('/kategori/{id}', [KategoriController::class, 'show']);
    Route::get('/alat', [AlatController::class, 'index']);
    Route::get('/alat/{id}', [AlatController::class, 'show']);

    // ─── Peminjaman ────────────────────────────────────────────────────────
    Route::get('/peminjaman', [PeminjamanController::class, 'index']);
    Route::get('/peminjaman/{id}', [PeminjamanController::class, 'show']);

    // Peminjam: buat & hapus pengajuan peminjaman miliknya
    Route::middleware(['role:peminjam,admin,petugas'])->group(function () {
        Route::post('/peminjaman', [PeminjamanController::class, 'store']);
        Route::delete('/peminjaman/{id}', [PeminjamanController::class, 'destroy']);
    });

    // ─── Route khusus Admin & Petugas ─────────────────────────────────────
    Route::middleware(['role:admin,petugas'])->group(function () {

        // Manajemen Kategori
        Route::post('/kategori', [KategoriController::class, 'store']);
        Route::put('/kategori/{id}', [KategoriController::class, 'update']);
        Route::delete('/kategori/{id}', [KategoriController::class, 'destroy']);

        // Manajemen Alat
        Route::post('/alat', [AlatController::class, 'store']);
        Route::put('/alat/{id}', [AlatController::class, 'update']);
        Route::delete('/alat/{id}', [AlatController::class, 'destroy']);

        // Approval Peminjaman
        Route::patch('/peminjaman/{id}/approve', [PeminjamanController::class, 'approve']);
        Route::patch('/peminjaman/{id}/reject', [PeminjamanController::class, 'reject']);

        // Pengembalian
        Route::get('/pengembalian', [PengembalianController::class, 'index']);
        Route::post('/pengembalian', [PengembalianController::class, 'store']);
        Route::get('/pengembalian/{id}', [PengembalianController::class, 'show']);
        Route::put('/pengembalian/{id}', [PengembalianController::class, 'update']);
    });

    // ─── Route khusus Admin saja ───────────────────────────────────────────
    Route::middleware(['role:admin'])->group(function () {
        
        // Manajemen User (Admin bisa CRUD semua user)
        Route::get('/users', [\App\Http\Controllers\UserController::class, 'index']);
        Route::post('/users', [\App\Http\Controllers\UserController::class, 'store']);
        Route::put('/users/{id}', [\App\Http\Controllers\UserController::class, 'update']);
        Route::delete('/users/{id}', [\App\Http\Controllers\UserController::class, 'destroy']);
    });
});
