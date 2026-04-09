<?php

namespace Database\Factories;

use App\Models\Alat;
use App\Models\Kategori;
use Illuminate\Database\Eloquent\Factories\Factory;

class AlatFactory extends Factory
{
    protected $model = Alat::class;

    public function definition(): array
    {
        return [
            'nama_alat'   => fake()->words(2, true),
            'deskripsi'   => fake()->sentence(),
            'stok'        => fake()->numberBetween(1, 10),
            'id_kategori' => Kategori::factory(),
        ];
    }
}
