<?php

namespace App\Http\Controllers;

use App\Models\Gaji;
use App\Models\Panen;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Log;

class GajiController extends Controller
{
    /**
     * Store a newly created resource in storage.
     */
    // app/Http/Controllers/GajiController.php

    public function store(Request $request)
    {
        try {
            $validated = $request->validate([
                'id_panen'         => 'required|exists:tb_panen,id_panen',
                'upah_kotor'       => 'required|numeric',
                'potongan_denda'   => 'required|numeric',
                'upah_clean'       => 'required|numeric',
                'periode_rekap'    => 'required|string',
                'signature_data'   => 'nullable|string',
                'bukti_pembayaran' => 'nullable|string', // base64 string, bukan file upload
            ]);

            $signaturePath = null;
            $buktiPath = null;

            // 1. Proses Tanda Tangan
            if ($request->filled('signature_data')) {
                $base64Image = $request->signature_data;
                if (preg_match('/^data:image\/(\w+);base64,/', $base64Image)) {
                    $data = substr($base64Image, strpos($base64Image, ',') + 1);
                    $data = base64_decode($data);
                    $extension = 'png';
                    $fileName = 'signatures/' . uniqid() . '.' . $extension;
                    Storage::disk('public')->put($fileName, $data);
                    $signaturePath = $fileName;
                }
            }

            // 2. Proses Upload Bukti Pembayaran (base64, sama seperti signature)
            if ($request->filled('bukti_pembayaran')) {
                $base64Bukti = $request->bukti_pembayaran;
                if (preg_match('/^data:image\/(\w+);base64,/', $base64Bukti, $type)) {
                    $data = substr($base64Bukti, strpos($base64Bukti, ',') + 1);
                    $data = base64_decode($data);
                    $extension = $type[1] ?? 'png';
                    $fileName = 'bukti_pembayaran/' . uniqid() . '.' . $extension;
                    Storage::disk('public')->put($fileName, $data);
                    $buktiPath = $fileName;
                }
            }

            // 3. Simpan ke database
            Gaji::create([
                'id_panen'         => $validated['id_panen'],
                'upah_kotor'       => $validated['upah_kotor'],
                'potongan_denda'   => $validated['potongan_denda'],
                'upah_clean'       => $validated['upah_clean'],
                'status_bayar'     => 1,
                'tanda_tangan'     => $signaturePath,
                'bukti_pembayaran' => $buktiPath, // Simpan path file
                'periode_rekap'    => $validated['periode_rekap'],
            ]);

            // 4. Update status panen
            Panen::where('id_panen', $validated['id_panen'])->update(['status_bayar' => 1]);

            return response()->json([
                'status'  => 'success',
                'message' => 'Validasi dan bukti pembayaran berhasil disimpan.'
            ], 201);

        } catch (\Exception $e) {
            Log::error('Gagal validasi gaji: ' . $e->getMessage());
            return response()->json([
                'status'  => 'error',
                'message' => 'Terjadi kesalahan pada server.'
            ], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $gaji = Gaji::where('id_panen', $id)->first();

        if (!$gaji) {
            return response()->json([
                'status'  => 'error',
                'message' => 'Data validasi tidak ditemukan'
            ], 404);
        }

        return response()->json([
            'status' => 'success',
            'data'   => $gaji
        ]);
    }
}