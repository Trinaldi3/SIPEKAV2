<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Daftarkan seeder Anda di sini agar dieksekusi berurutan
        $this->call([
            AdminSeeder::class,
            PemanenSeeder::class,
        ]);
    }
}