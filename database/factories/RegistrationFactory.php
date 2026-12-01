<?php

namespace Database\Factories;

use App\Enum\RegistrationStatus;
use App\Models\Extracurricular;
use App\Models\Registration;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class RegistrationFactory extends Factory
{
    public function definition(): array
    {
        return [
            'user_id' => User::factory()->student()->withProfile(),
            'extracurricular_id' => Extracurricular::factory(),
            'status' => fake()->randomElement([
                ...array_fill(0, 5, RegistrationStatus::Accepted),
                ...array_fill(0, 2, RegistrationStatus::Rejected),
                ...array_fill(0, 3, RegistrationStatus::Pending),
            ]),
        ];
    }

    public function pending(): static
    {
        return $this->state(fn (array $attributes) => ['status' => RegistrationStatus::Pending]);
    }

    public function accepted(): static
    {
        return $this->state(fn (array $attributes) => ['status' => RegistrationStatus::Accepted]);
    }

    public function rejected(): static
    {
        return $this->state(fn (array $attributes) => ['status' => RegistrationStatus::Rejected]);
    }
}
