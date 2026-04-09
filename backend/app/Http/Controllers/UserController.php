<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    /**
     * Tampilkan semua user (beserta role-nya).
     * Boleh diakses Admin saja
     */
    public function index()
    {
        return response()->json(User::latest('id_user')->get());
    }

    /**
     * Simpan user baru (bisa petugas atau peminjam atau admin).
     */
    public function store(Request $request)
    {
        $request->validate([
            'username' => 'required|string|max:50|unique:user,username',
            'email'    => 'required|email|max:150|unique:user,email',
            'password' => 'required|string|min:6',
            'role'     => 'required|in:admin,petugas,peminjam',
        ]);

        $user = User::create([
            'username' => $request->username,
            'email'    => $request->email,
            'password' => Hash::make($request->password),
            'role'     => $request->role,
        ]);

        return response()->json([
            'message' => 'User berhasil ditambahkan.',
            'user'    => $user,
        ], 201);
    }

    /**
     * Update data user.
     */
    public function update(Request $request, $id)
    {
        $user = User::findOrFail($id);

        $request->validate([
            'username' => 'sometimes|required|string|max:50|unique:user,username,' . $id . ',id_user',
            'email'    => 'sometimes|required|email|max:150|unique:user,email,' . $id . ',id_user',
            'password' => 'nullable|string|min:6',
            'role'     => 'sometimes|required|in:admin,petugas,peminjam',
        ]);

        $data = $request->only(['username', 'email', 'role']);
        if ($request->filled('password')) {
            $data['password'] = Hash::make($request->password);
        }

        $user->update($data);

        return response()->json([
            'message' => 'User berhasil diupdate.',
            'user'    => $user,
        ]);
    }

    /**
     * Hapus user.
     */
    public function destroy($id)
    {
        $user = User::findOrFail($id);

        // Jangan hapus diri sendiri (opsional untuk keamanan admin aktif)
        if (auth()->id() == $id) {
            return response()->json([
                'message' => 'Tidak dapat menghapus akun Anda sendiri.',
            ], 422);
        }

        $user->delete();

        return response()->json(['message' => 'User berhasil dihapus.']);
    }
}
