<?php

namespace Database\Factories;

use App\Models\Extracurricular;
use App\Models\ExtracurricularMentor;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class ExtracurricularMentorFactory extends Factory
{
    public function definition(): array
    {
        return [
            'user_id' => User::factory()->mentor()->withProfile(),
            'extracurricular_id' => Extracurricular::factory(),
        ];
    }
}
