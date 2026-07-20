<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::disableForeignKeyConstraints();
        Schema::create('tb_panen', function (Blueprint $table) {
            $table->id('id_panen');
            $table->unsignedBigInteger('id_pemanen');
            $table->date('tanggal_panen');
            $table->decimal('berat_buah', 8, 2);
            $table->enum('kategori_lahan', ['Datar', 'Sulit']);
            $table->decimal('denda_grading', 10, 2)->default(0.00);
            $table->enum('status_sinkron', ['Tersinkron', 'Belum']);
            $table->boolean('status_bayar')->default(false);
            $table->timestamps();

            // Hubungan Relasi (Foreign Key)
            $table->foreign('id_pemanen')->references('id_pemanen')->on('tb_pemanen')->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tb_panen');
    }
};