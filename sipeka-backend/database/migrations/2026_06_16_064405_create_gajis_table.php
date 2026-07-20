<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
  public function up(): void
{
    // Tambahkan ini untuk mematikan pengecekan relasi sementara
    Schema::disableForeignKeyConstraints();

    Schema::create('tb_gaji', function (Blueprint $table) {
        $table->id('id_gaji');
        $table->unsignedBigInteger('id_panen');
        $table->decimal('upah_kotor', 12, 2);
        $table->decimal('potongan_denda', 12, 2);
        $table->decimal('upah_clean', 12, 2);
      // Di dalam migrasi create_tb_gaji_table
        $table->boolean('status_bayar')->default(0);
        $table->string('tanda_tangan', 255)->nullable();
        $table->string('periode_rekap', 20);
        $table->timestamps();

        // Relasi ini sekarang akan aman dibuat belakangan
        $table->foreign('id_panen')->references('id_panen')->on('tb_panen')->onDelete('cascade');
    });

    // Aktifkan kembali pengecekan relasi
    Schema::enableForeignKeyConstraints();
}
    public function down(): void
    {
        Schema::dropIfExists('tb_gaji');
    }
};