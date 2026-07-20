<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Gaji extends Model
{
    protected $table = 'tb_gaji';
    protected $primaryKey = 'id_gaji';

    protected $fillable = [
        'id_panen',
        'upah_kotor',
        'potongan_denda',
        'upah_clean',
        'status_bayar',
        'tanda_tangan',
        'periode_rekap',
        'bukti_pembayaran',
    ];

    public function panen(): BelongsTo
    {
        return $this->belongsTo(Panen::class, 'id_panen', 'id_panen');
    }
}