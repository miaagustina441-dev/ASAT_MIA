<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class AdminSeeder extends Seeder
{
    /**
     * Jalankan seeder database.
     */
    public function run(): void
{
    echo "✅ Starting Admin Seeder...\n";

    $user = User::updateOrCreate(
        ['email' => 'admin@librahub.com'],
        [
            'name' => 'Admin LibraHub',
            'password' => Hash::make('admin123'),
            'role' => 'admin',
        ]
    );

    echo "✅ Admin user created/updated: {$user->email}\n";
}
}
