<?php

namespace Database\Factories;

use App\Models\Peminjaman;
use App\Models\User;
use App\Models\Alat;
use Illuminate\Database\Eloquent\Factories\Factory;

class PeminjamanFactory extends Factory
{
    protected $model = Peminjaman::class;

    public function definition(): array
    {
        $tglPinjam = fake()->dateTimeBetween('-1 month', 'now');
        $tglKembali = fake()->dateTimeBetween($tglPinjam, '+1 month');

        return [
            'id_user'         => User::factory(),
            'id_alat'         => Alat::factory(),
            'tanggal_pinjam'  => $tglPinjam->format('Y-m-d'),
            'tanggal_kembali' => $tglKembali->format('Y-m-d'),
            'status'          => fake()->randomElement(['pending', 'disetujui', 'dikembalikan', 'ditolak']),
        ];
    }
}
