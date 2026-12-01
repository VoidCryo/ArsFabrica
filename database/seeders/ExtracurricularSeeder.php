<?php

namespace Database\Seeders;

use App\Models\Extracurricular;
use App\Models\ExtracurricularMedia;
use Illuminate\Database\Seeder;

class ExtracurricularSeeder extends Seeder
{
    public function run(): void
    {
        Extracurricular::factory()
            ->count(12)
            ->create()
            ->each(function (Extracurricular $extracurricular) {
                ExtracurricularMedia::factory()
                    ->count(fake()->numberBetween(1, 3))
                    ->for($extracurricular)
                    ->create();
            });
    }
}
