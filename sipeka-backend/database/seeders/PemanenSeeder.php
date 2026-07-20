<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class PemanenSeeder extends Seeder
{
    public function run(): void
    {
        // Masukkan data User dulu agar id_user valid (Foreign Key)
        DB::table('tb_users')->insert([
            'username' => 'pemanen1',
            'email' => 'pemanen1@sipeka.id',
            'password' => bcrypt('password123'),
            'role' => 'pemanen',
        ]);

        // Masukkan data Pemanen
        DB::table('tb_pemanen')->insert([
            'id_user' => 2,
            'nama_pemanen' => 'Budi Santoso',
            'no_hp' => '081234567890',
            'status_aktif' => true,
        ]);
        
        // Tambahkan data kedua
        DB::table('tb_users')->insert([
            'username' => 'pemanen2',
            'email' => 'pemanen2@sipeka.id',
            'password' => bcrypt('password123'),
            'role' => 'pemanen',
        ]);

        DB::table('tb_pemanen')->insert([
            'id_user' => 3,
            'nama_pemanen' => 'Siti Aminah',
            'no_hp' => '082198765432',
            'status_aktif' => true,
        ]);

        
    }
}