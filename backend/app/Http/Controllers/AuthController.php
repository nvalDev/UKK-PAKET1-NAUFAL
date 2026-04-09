<?php

namespace App\Http\Controllers;

use App\Models\LogAktivitas;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    /**
     * Login user dan buat session.
     */
    public function login(Request $request)
    {
        $request->validate([
            'username' => 'required|string',
            'password' => 'required|string',
        ]);

        $user = User::where('username', $request->username)->first();

        if (! $user || ! Hash::check($request->password, $user->password)) {
            throw ValidationException::withMessages([
                'username' => ['Username atau password salah.'],
            ]);
        }

        // Catat log aktivitas login
        LogAktivitas::create([
            'id_user'   => $user->id_user,
            'deskripsi' => 'Login ke sistem',
            'waktu'     => now(),
        ]);

        // Buat token session (menggunakan session-based auth)
        Auth::login($user);
        $request->session()->regenerate();

        return response()->json([
            'message' => 'Login berhasil.',
            'user'    => [
                'id_user'  => $user->id_user,
                'username' => $user->username,
                'email'    => $user->email,
                'role'     => $user->role,
            ],
        ]);
    }

    /**
     * Logout user.
     */
    public function logout(Request $request)
    {
        if (Auth::check()) {
            LogAktivitas::create([
                'id_user'   => Auth::user()->id_user,
                'deskripsi' => 'Logout dari sistem',
                'waktu'     => now(),
            ]);
        }

        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json(['message' => 'Logout berhasil.']);
    }

    /**
     * Ambil data user yang sedang login.
     */
    public function me(Request $request)
    {
        $user = Auth::user();

        return response()->json([
            'user' => [
                'id_user'  => $user->id_user,
                'username' => $user->username,
                'email'    => $user->email,
                'role'     => $user->role,
            ],
        ]);
    }

    /**
     * Register user baru (hanya admin).
     */
    public function register(Request $request)
    {
        $request->validate([
            'username' => 'required|string|max:50|unique:user,username',
            'email'    => 'required|email|max:150|unique:user,email',
            'password' => 'required|string|min:6|confirmed',
            'role'     => 'required|in:admin,petugas,peminjam',
        ]);

        $user = User::create([
            'username' => $request->username,
            'email'    => $request->email,
            'password' => Hash::make($request->password),
            'role'     => $request->role,
        ]);

        return response()->json([
            'message' => 'User berhasil dibuat.',
            'user'    => [
                'id_user'  => $user->id_user,
                'username' => $user->username,
                'email'    => $user->email,
                'role'     => $user->role,
            ],
        ], 201);
    }
}
