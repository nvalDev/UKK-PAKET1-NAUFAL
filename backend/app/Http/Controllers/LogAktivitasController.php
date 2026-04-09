<?php

namespace App\Http\Controllers;

use App\Models\LogAktivitas;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class LogAktivitasController extends Controller
{
    /**
     * Tampilkan log aktivitas.
     * - Admin: lihat semua log
     * - Petugas & Peminjam: hanya log miliknya sendiri
     */
    public function index(Request $request)
    {
        $user  = Auth::user();
        $query = LogAktivitas::with('user')->latest('waktu');

        if ($user->role !== 'admin') {
            $query->where('id_user', $user->id_user);
        }

        // Filter berdasarkan user tertentu (admin saja)
        if ($user->role === 'admin' && $request->filled('id_user')) {
            $query->where('id_user', $request->id_user);
        }

        // Filter tanggal
        if ($request->filled('tanggal')) {
            $query->whereDate('waktu', $request->tanggal);
        }

        $logs = $query->get();

        return response()->json($logs);
    }

    /**
     * Tampilkan detail satu log.
     */
    public function show($id)
    {
        $user = Auth::user();
        $log  = LogAktivitas::with('user')->findOrFail($id);

        if ($user->role !== 'admin' && $log->id_user !== $user->id_user) {
            return response()->json(['message' => 'Akses ditolak.'], 403);
        }

        return response()->json($log);
    }
}
