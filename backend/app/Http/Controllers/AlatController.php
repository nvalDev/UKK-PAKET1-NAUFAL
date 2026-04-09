<?php

namespace App\Http\Controllers;

use App\Models\Alat;
use Illuminate\Http\Request;

class AlatController extends Controller
{
    /**
     * Tampilkan semua alat beserta kategorinya.
     */
    public function index(Request $request)
    {
        $query = Alat::with('kategori');

        // Filter berdasarkan kategori
        if ($request->filled('id_kategori')) {
            $query->where('id_kategori', $request->id_kategori);
        }

        // Filter berdasarkan stok tersedia
        if ($request->boolean('tersedia')) {
            $query->where('stok', '>', 0);
        }

        // Search berdasarkan nama
        if ($request->filled('search')) {
            $query->where('nama_alat', 'like', '%' . $request->search . '%');
        }

        $alat = $query->get();

        return response()->json($alat);
    }

    /**
     * Simpan alat baru.
     */
    public function store(Request $request)
    {
        $request->validate([
            'nama_alat'   => 'required|string|max:50',
            'deskripsi'   => 'nullable|string',
            'stok'        => 'required|integer|min:0',
            'harga'       => 'required|numeric|min:0',
            'id_kategori' => 'required|exists:kategori,id_kategori',
            'gambar'      => 'nullable|image|mimes:jpeg,png,jpg,svg,webp|max:10048',
        ]);

        $data = $request->only(['nama_alat', 'deskripsi', 'stok', 'harga', 'id_kategori']);

        if ($request->hasFile('gambar')) {
            $file = $request->file('gambar');
            $filename = time() . '_' . $file->getClientOriginalName();
            $file->move(public_path('images'), $filename);
            $data['gambar'] = 'images/' . $filename;
        }

        $alat = Alat::create($data);
        $alat->load('kategori');

        return response()->json([
            'message' => 'Alat berhasil ditambahkan.',
            'alat'    => $alat,
        ], 201);
    }

    /**
     * Tampilkan detail alat.
     */
    public function show($id)
    {
        $alat = Alat::with('kategori')->findOrFail($id);

        return response()->json($alat);
    }

    /**
     * Update alat.
     */
    public function update(Request $request, $id)
    {
        $alat = Alat::findOrFail($id);

        $request->validate([
            'nama_alat'   => 'sometimes|required|string|max:50',
            'deskripsi'   => 'nullable|string',
            'stok'        => 'sometimes|required|integer|min:0',
            'harga'       => 'sometimes|required|numeric|min:0',
            'id_kategori' => 'sometimes|required|exists:kategori,id_kategori',
            'gambar'      => 'nullable|image|mimes:jpeg,png,jpg,svg,webp|max:10048',
        ]);

        $data = $request->only(['nama_alat', 'deskripsi', 'stok', 'harga', 'id_kategori']);

        if ($request->hasFile('gambar')) {
            $file = $request->file('gambar');
            $filename = time() . '_' . $file->getClientOriginalName();
            $file->move(public_path('images'), $filename);
            $data['gambar'] = 'images/' . $filename;
            
            // Delete old file if exists
            if ($alat->gambar && file_exists(public_path($alat->gambar))) {
                @unlink(public_path($alat->gambar));
            }
        }

        $alat->update($data);
        $alat->load('kategori');

        return response()->json([
            'message' => 'Alat berhasil diupdate.',
            'alat'    => $alat,
        ]);
    }

    /**
     * Hapus alat.
     */
    public function destroy($id)
    {
        $alat = Alat::findOrFail($id);

        if ($alat->peminjaman()->whereIn('status', ['pending', 'disetujui'])->exists()) {
            return response()->json([
                'message' => 'Alat tidak bisa dihapus karena sedang dalam proses peminjaman.',
            ], 422);
        }

        $alat->delete();

        return response()->json(['message' => 'Alat berhasil dihapus.']);
    }
}
