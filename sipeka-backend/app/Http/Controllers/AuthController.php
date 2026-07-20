<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        $user = User::where('email', $request->email)->first();

        // Cek user dan password
        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json(['message' => 'Email atau password salah'], 401);
        }

        // Buat token (Pastikan Model User pakai HasApiTokens)
        $token = $user->createToken('auth_token')->plainTextToken;

        // Ambil id_pemanen jika rolenya pemanen
        $id_pemanen = null;
        if ($user->role === 'pemanen') {
            $pemanen = \App\Models\Pemanen::where('id_user', $user->id_user)->first();
            $id_pemanen = $pemanen ? $pemanen->id_pemanen : null;
        }

        return response()->json([
            'status' => 'success',
            'access_token' => $token,
            'role' => $user->role,
            'id_pemanen' => $id_pemanen
        ]);
    }

    public function logout(Request $request)
    {
        $request->user()->tokens()->delete();
        return response()->json(['message' => 'Logout berhasil']);
    }
}