<?php

namespace App\Http\Controllers;

use App\Models\Peminjaman;
use App\Models\Pengembalian;
use Illuminate\Http\Request;

class PengembalianController extends Controller
{
    /**
     * Tampilkan semua data pengembalian.
     */
    public function index()
    {
        $pengembalian = Pengembalian::with(['peminjaman.user', 'peminjaman.alat.kategori'])
            ->latest('id_pengembalian')
            ->get();

        return response()->json($pengembalian);
    }

    /**
     * Proses pengembalian alat.
     * Otomatis hitung denda jika terlambat (berdasarkan harga denda/hari dari tabel alat).
     */
    public function store(Request $request)
    {
        $request->validate([
            'id_peminjaman'  => 'required|exists:peminjaman,id_peminjaman',
            'tanggal_kembali' => 'required|date',
        ]);

        $peminjaman = Peminjaman::with('alat')->findOrFail($request->id_peminjaman);

        if ($peminjaman->status !== 'disetujui') {
            return response()->json([
                'message' => 'Peminjaman tidak dalam status disetujui.',
            ], 422);
        }

        if ($peminjaman->pengembalian) {
            return response()->json([
                'message' => 'Pengembalian untuk peminjaman ini sudah tercatat.',
            ], 422);
        }

        // Hitung denda keterlambatan (Harga perhari * Jumlah Hari Telat)
        $denda           = 0;
        $tanggalKembali  = \Carbon\Carbon::parse($request->tanggal_kembali);
        $batasKembali    = \Carbon\Carbon::parse($peminjaman->tanggal_kembali);

        if ($tanggalKembali->gt($batasKembali)) {
            $hariTerlambat = $batasKembali->diffInDays($tanggalKembali);
            $tarifDenda = $peminjaman->alat->harga ?? 0;
            $denda = $hariTerlambat * $tarifDenda;
        }

        // Simpan pengembalian
        $pengembalian = Pengembalian::create([
            'id_peminjaman'  => $peminjaman->id_peminjaman,
            'tanggal_kembali' => $request->tanggal_kembali,
            'denda'          => $denda,
        ]);

        // Update status peminjaman dan kembalikan stok
        $peminjaman->update(['status' => 'dikembalikan']);
        $peminjaman->alat->increment('stok');

        $pengembalian->load(['peminjaman.user', 'peminjaman.alat.kategori']);

        return response()->json([
            'message'      => 'Pengembalian berhasil dicatat.',
            'pengembalian' => $pengembalian,
            'denda'        => 'Rp ' . number_format($denda, 0, ',', '.'),
        ], 201);
    }

    /**
     * Tampilkan detail satu pengembalian.
     */
    public function show($id)
    {
        $pengembalian = Pengembalian::with(['peminjaman.user', 'peminjaman.alat.kategori'])
            ->findOrFail($id);

        return response()->json($pengembalian);
    }

    /**
     * Update data pengembalian (misal koreksi denda).
     */
    public function update(Request $request, $id)
    {
        $pengembalian = Pengembalian::findOrFail($id);

        $request->validate([
            'tanggal_kembali' => 'sometimes|required|date',
            'denda'           => 'sometimes|required|numeric|min:0',
        ]);

        $pengembalian->update($request->only(['tanggal_kembali', 'denda']));

        return response()->json([
            'message'      => 'Pengembalian berhasil diupdate.',
            'pengembalian' => $pengembalian->fresh(['peminjaman.user', 'peminjaman.alat']),
        ]);
    }
}
