<?php

namespace App\Http\Controllers;

use App\Models\Panen;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class PanenController extends Controller
{
    /**
     * Mengambil data panen beserta relasi pemanen
     */
    public function index()
    {
        try {
            $panen = Panen::with('pemanen')->latest()->get();
            return response()->json(['status' => 'success', 'data' => $panen]);
        } catch (\Exception $e) {
            return response()->json(['status' => 'error', 'message' => $e->getMessage()], 500);
        }
    }

    /**
     * Menyimpan data panen baru
     */
    public function store(Request $request)
    {
        try {
            $validated = $request->validate([
                'id_pemanen'    => 'required|exists:tb_pemanen,id_pemanen',
                'tanggal_panen' => 'required|date',
                'berat_buah'    => 'required|numeric',
                'kategori_lahan'=> 'required|in:Datar,Sulit',
                'denda_grading' => 'nullable|numeric',
                'status_sinkron'=> 'required|in:Tersinkron,Belum',
            ]);

            $validated['status_bayar'] = 0;

            $panen = Panen::create($validated);
            return response()->json([
                'status' => 'success', 
                'message' => 'Data panen berhasil disimpan', 
                'data' => $panen
            ], 201);
            
        } catch (\Exception $e) {
            Log::error('Gagal simpan panen: ' . $e->getMessage());
            return response()->json([
                'status' => 'error', 
                'message' => 'Terjadi kesalahan pada server: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Update status bayar
     */
    public function updateStatus(Request $request, $id_panen) 
    {
        try {
            $request->validate([
                'status_bayar' => 'required|integer|in:0,1'
            ]);

            // Memaksa query untuk melakukan SQL UPDATE secara langsung berdasarkan primary key id_panen
            $updated = Panen::where('id_panen', $id_panen)->update([
                'status_bayar' => $request->input('status_bayar')
            ]);

            if ($updated === 0) {
                return response()->json([
                    'status' => 'error', 
                    'message' => 'Data panen tidak ditemukan untuk pembaruan status'
                ], 404);
            }

            return response()->json([
                'status' => 'success', 
                'message' => 'Status pembayaran berhasil diupdate'
            ]);

        } catch (\Exception $e) {
            Log::error('Gagal update status: ' . $e->getMessage());
            return response()->json(['status' => 'error', 'message' => $e->getMessage()], 500);
        }
    }

    /**
     * Mengambil rincian panen berdasarkan ID Pemanen untuk halaman Rincian Premi
     */
   public function getRincianByPemanen($id_pemanen)
{
    try {

        // BARU: eager load relasi 'gaji' agar tanda tangan & bukti bayar ikut terbawa
        $panen = Panen::with('gaji')
                      ->where('id_pemanen', $id_pemanen)
                      ->where('status_bayar', 1)
                      ->latest()
                      ->get();

        return response()->json([
            'status' => 'success',
            'data' => $panen
        ]);

    } catch (\Exception $e) {

        return response()->json([
            'status' => 'error',
            'message' => $e->getMessage()
        ], 500);

    }
}

    /**
     * Display the specified resource.
     */
    public function show($id_panen)
    {
        try {
            // Menggunakan query statis untuk menghindari eloquent memicu inisialisasi record baru
            $panen = Panen::with('pemanen')->where('id_panen', $id_panen)->first();
            
            if (!$panen) {
                return response()->json([
                    'status' => 'error',
                    'message' => 'Data panen tidak ditemukan'
                ], 404);
            }
            
            return response()->json([
                'status' => 'success',
                'data' => $panen
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'status' => 'error',
                'message' => 'Terjadi kesalahan pada server: ' . $e->getMessage()
            ], 500);
        }
    }
}