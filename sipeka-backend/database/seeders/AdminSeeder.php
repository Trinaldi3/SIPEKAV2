<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class AdminSeeder extends Seeder
{
    public function run(): void
    {
        User::create([
            'username' => 'admin_sipeka',
            'email'    => 'admin@sipeka.id',
            'password' => Hash::make('admin123'), // Ganti sesuai keinginan
            'role'     => 'admin',
        ]);
    }
}