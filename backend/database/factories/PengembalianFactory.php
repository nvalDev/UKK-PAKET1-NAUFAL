<?php

namespace Database\Factories;

use App\Models\Pengembalian;
use App\Models\Peminjaman;
use Illuminate\Database\Eloquent\Factories\Factory;

class PengembalianFactory extends Factory
{
    protected $model = Pengembalian::class;

    public function definition(): array
    {
        return [
            'id_peminjaman'  => Peminjaman::factory(),
            'tanggal_kembali' => fake()->dateTimeBetween('-1 week', 'now')->format('Y-m-d'),
            'denda'          => fake()->randomElement([0, 5000, 10000, 25000]),
        ];
    }
}
