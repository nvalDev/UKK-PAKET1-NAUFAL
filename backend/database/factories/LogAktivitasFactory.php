<?php

namespace Database\Factories;

use App\Models\LogAktivitas;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class LogAktivitasFactory extends Factory
{
    protected $model = LogAktivitas::class;

    public function definition(): array
    {
        return [
            'id_user'   => User::factory(),
            'deskripsi' => substr(fake()->sentence(), 0, 50),
            'waktu'     => fake()->dateTimeThisMonth(),
        ];
    }
}
