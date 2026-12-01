<?php

namespace Database\Factories;

use App\Enum\UserRole;
use App\Models\Profile;
use App\Models\User;
use Database\Factories\Concerns\GeneratesIndonesianNames;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class UserFactory extends Factory
{
    use GeneratesIndonesianNames;

    protected static ?string $password;

    public function definition(): array
    {
        $name = $this->indonesianName();

        return [
            "name" => $name,
            "email" =>
                Str::slug($name, ".") .
                fake()->unique()->numberBetween(10, 99999) .
                "@fabrica.ars",
            "email_verified_at" => now(),
            "password" => (static::$password ??= Hash::make("password")),
            "remember_token" => Str::random(10),
            "role" => UserRole::Student,
        ];
    }

    public function unverified(): static
    {
        return $this->state(
            fn(array $attributes) => [
                "email_verified_at" => null,
            ],
        );
    }

    public function admin(): static
    {
        return $this->state(
            fn(array $attributes) => [
                "role" => UserRole::Admin,
            ],
        );
    }

    public function mentor(): static
    {
        return $this->state(
            fn(array $attributes) => [
                "role" => UserRole::Mentor,
            ],
        );
    }

    public function student(): static
    {
        return $this->state(
            fn(array $attributes) => [
                "role" => UserRole::Student,
            ],
        );
    }

    public function withProfile(): static
    {
        return $this->afterCreating(function (User $user) {
            $profile = Profile::factory();

            $profile = match ($user->role) {
                UserRole::Student => $profile->student(),
                UserRole::Mentor => $profile->mentor(),
                UserRole::Admin => $profile->admin(),
            };

            $profile->create([
                "user_id" => $user->id,
                "fullname" => $user->name,
            ]);
        });
    }
}
