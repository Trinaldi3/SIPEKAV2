<?php

namespace App\Http\Controllers;

use App\Models\Pemanen;
use Illuminate\Http\Request;

class PemanenController extends Controller
{
    // Fungsi untuk mengambil semua data pemanen (GET)
    public function index()
    {
        $pemanen = Pemanen::all();
        
        return response()->json([
            'status' => 'success',
            'message' => 'Data pemanen berhasil diambil',
            'data' => $pemanen
        ], 200);
    }

    // Fungsi untuk menambah data pemanen baru (POST)
    public function store(Request $request)
    {
        // Validasi input dari React
        $request->validate([
            'id_user' => 'required|exists:tb_users,id_user',
            'nama_pemanen' => 'required|string|max:100',
            'no_hp' => 'nullable|string|max:15',
            'status_aktif' => 'boolean'
        ]);

        // Simpan ke database
        $pemanen = Pemanen::create($request->all());

        return response()->json([
            'status' => 'success',
            'message' => 'Data pemanen berhasil ditambahkan',
            'data' => $pemanen
        ], 201);
    }

    
}