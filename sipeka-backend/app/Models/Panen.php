<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Panen extends Model
{
    protected $table = 'tb_panen';
    protected $primaryKey = 'id_panen';
    public $timestamps = true; 

    protected $fillable = [
        'id_pemanen', 
        'tanggal_panen', 
        'berat_buah', 
        'kategori_lahan', 
        'denda_grading', 
        'status_sinkron',
        'status_bayar', // Menambahkan kolom ini agar bisa di-update
    ];

    public function pemanen() {
        return $this->belongsTo(Pemanen::class, 'id_pemanen', 'id_pemanen');
    }

    // BARU: relasi ke data validasi gaji (tanda tangan & bukti pembayaran)
    public function gaji() {
        return $this->hasOne(Gaji::class, 'id_panen', 'id_panen');
    }
}