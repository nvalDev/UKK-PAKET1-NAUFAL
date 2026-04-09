<?php

namespace App\Http\Controllers;

use App\Models\Alat;
use App\Models\Peminjaman;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class PeminjamanController extends Controller
{
    /**
     * Tampilkan semua peminjaman.
     * - Admin & Petugas: lihat semua
     * - Peminjam: hanya lihat miliknya sendiri
     */
    public function index(Request $request)
    {
        $user  = Auth::user();
        $query = Peminjaman::with(['user', 'alat.kategori', 'pengembalian']);

        if ($user->role === 'peminjam') {
            $query->where('id_user', $user->id_user);
        }

        // Filter status
        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        // Filter tanggal
        if ($request->filled('tanggal_pinjam')) {
            $query->whereDate('tanggal_pinjam', $request->tanggal_pinjam);
        }

        $peminjaman = $query->latest('id_peminjaman')->get();

        return response()->json($peminjaman);
    }

    /**
     * Buat pengajuan peminjaman baru (peminjam saja).
     */
    public function store(Request $request)
    {
        $request->validate([
            'id_alat'         => 'required|exists:alat,id_alat',
            'tanggal_pinjam'  => 'required|date|after_or_equal:today',
            'tanggal_kembali' => 'required|date|after:tanggal_pinjam',
        ]);

        $alat = Alat::findOrFail($request->id_alat);

        if ($alat->stok < 1) {
            return response()->json([
                'message' => 'Stok alat tidak tersedia.',
            ], 422);
        }

        $peminjaman = Peminjaman::create([
            'id_user'         => Auth::user()->id_user,
            'id_alat'         => $request->id_alat,
            'tanggal_pinjam'  => $request->tanggal_pinjam,
            'tanggal_kembali' => $request->tanggal_kembali,
            'status'          => 'pending',
        ]);

        $peminjaman->load(['user', 'alat.kategori']);

        return response()->json([
            'message'    => 'Pengajuan peminjaman berhasil dikirim.',
            'peminjaman' => $peminjaman,
        ], 201);
    }

    /**
     * Tampilkan detail peminjaman.
     */
    public function show($id)
    {
        $user       = Auth::user();
        $peminjaman = Peminjaman::with(['user', 'alat.kategori', 'pengembalian'])->findOrFail($id);

        // Peminjam hanya bisa lihat miliknya
        if ($user->role === 'peminjam' && $peminjaman->id_user !== $user->id_user) {
            return response()->json(['message' => 'Akses ditolak.'], 403);
        }

        return response()->json($peminjaman);
    }

    /**
     * Setujui peminjaman (admin / petugas).
     */
    public function approve($id)
    {
        $peminjaman = Peminjaman::findOrFail($id);

        if ($peminjaman->status !== 'pending') {
            return response()->json([
                'message' => 'Peminjaman tidak dalam status pending.',
            ], 422);
        }

        $alat = $peminjaman->alat;

        if ($alat->stok < 1) {
            return response()->json([
                'message' => 'Stok alat tidak mencukupi.',
            ], 422);
        }

        // Kurangi stok alat
        $alat->decrement('stok');

        $peminjaman->update(['status' => 'disetujui']);

        return response()->json([
            'message'    => 'Peminjaman berhasil disetujui.',
            'peminjaman' => $peminjaman->fresh(['user', 'alat.kategori']),
        ]);
    }

    /**
     * Tolak peminjaman (admin / petugas).
     */
    public function reject($id)
    {
        $peminjaman = Peminjaman::findOrFail($id);

        if ($peminjaman->status !== 'pending') {
            return response()->json([
                'message' => 'Peminjaman tidak dalam status pending.',
            ], 422);
        }

        $peminjaman->update(['status' => 'ditolak']);

        return response()->json([
            'message'    => 'Peminjaman ditolak.',
            'peminjaman' => $peminjaman->fresh(['user', 'alat.kategori']),
        ]);
    }

    /**
     * Hapus peminjaman (hanya yang berstatus pending / ditolak).
     */
    public function destroy($id)
    {
        $user       = Auth::user();
        $peminjaman = Peminjaman::findOrFail($id);

        if ($user->role === 'peminjam' && $peminjaman->id_user !== $user->id_user) {
            return response()->json(['message' => 'Akses ditolak.'], 403);
        }

        if (! in_array($peminjaman->status, ['pending', 'ditolak'])) {
            return response()->json([
                'message' => 'Peminjaman yang sudah disetujui tidak bisa dihapus.',
            ], 422);
        }

        $peminjaman->delete();

        return response()->json(['message' => 'Peminjaman berhasil dihapus.']);
    }
}
