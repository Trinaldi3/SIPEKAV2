<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('tb_panen', function (Blueprint $table) {
            // Hanya tambah jika belum ada
            if (!Schema::hasColumn('tb_panen', 'status_bayar')) {
                $table->boolean('status_bayar')->default(false);
            }
        });
    }

    public function down(): void
    {
        Schema::table('tb_panen', function (Blueprint $table) {
            $table->dropColumn('status_bayar');
        });
    }
};