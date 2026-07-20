<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tb_pemanen', function (Blueprint $table) {
            $table->id('id_pemanen');
            $table->unsignedBigInteger('id_user');
            $table->string('nama_pemanen', 100);
            $table->string('no_hp', 15)->nullable();
            $table->boolean('status_aktif')->default(true);
            $table->timestamps();

            // Hubungan Relasi (Foreign Key)
            $table->foreign('id_user')->references('id_user')->on('tb_users')->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tb_pemanen');
    }
};