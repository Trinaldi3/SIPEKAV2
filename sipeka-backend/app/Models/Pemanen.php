<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Pemanen extends Model
{
    protected $table = 'tb_pemanen';
    protected $primaryKey = 'id_pemanen';

    protected $fillable = [
        'id_user',
        'nama_pemanen',
        'no_hp',
        'status_aktif',
    ];

    // Relasi ke tabel users (Satu pemanen memiliki satu akun user)
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'id_user', 'id_user');
    }

    // Relasi ke tabel panen (Satu pemanen bisa memiliki banyak data panen)
    public function panen(): HasMany
    {
        return $this->hasMany(Panen::class, 'id_pemanen', 'id_pemanen');
    }
}