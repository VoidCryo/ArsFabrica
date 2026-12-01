<?php

namespace Database\Factories;

use App\Enum\ProfileGrade;
use App\Enum\ProfileMajor;
use App\Models\Profile;
use App\Models\User;
use Database\Factories\Concerns\GeneratesIndonesianNames;
use Illuminate\Database\Eloquent\Factories\Factory;

class ProfileFactory extends Factory
{
    use GeneratesIndonesianNames;

    public const PHONE_NUMBER = "085336346499";

    public function definition(): array
    {
        return [
            "user_id" => User::factory(),
            "avatar" => null,
            "fullname" => $this->indonesianName(),
            "bio" => fake()->boolean(60) ? fake()->sentence(10) : null,
            "grade" => null,
            "major" => null,
            "birthday" => fake()
                ->dateTimeBetween("-45 years", "-25 years")
                ->format("Y-m-d"),
            "phone_number" => self::PHONE_NUMBER,
        ];
    }

    public function student(): static
    {
        return $this->state(
            fn(array $attributes) => [
                "grade" => fake()->randomElement(ProfileGrade::cases()),
                "major" => fake()->randomElement(ProfileMajor::cases()),
                "birthday" => fake()
                    ->dateTimeBetween("-18 years", "-15 years")
                    ->format("Y-m-d"),
            ],
        );
    }

    public function mentor(): static
    {
        return $this->state(
            fn(array $attributes) => [
                "grade" => null,
                "major" => null,
                "birthday" => fake()
                    ->dateTimeBetween("-45 years", "-25 years")
                    ->format("Y-m-d"),
            ],
        );
    }

    public function admin(): static
    {
        return $this->mentor();
    }
}
