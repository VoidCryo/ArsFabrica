<?php

namespace Database\Factories;

use App\Enum\AttendanceStatus;
use App\Models\Attendance;
use App\Models\Registration;
use App\Models\Schedule;
use Illuminate\Database\Eloquent\Factories\Factory;

class AttendanceFactory extends Factory
{
    public function definition(): array
    {
        return [
            'registration_id' => Registration::factory()->accepted(),
            'schedule_id' => Schedule::factory()->past(),
            'status' => fake()->randomElement([
                ...array_fill(0, 6, AttendanceStatus::Present),
                AttendanceStatus::Alpha,
                ...array_fill(0, 2, AttendanceStatus::Sick),
                AttendanceStatus::Permission,
            ]),
        ];
    }

    public function present(): static
    {
        return $this->state(fn (array $attributes) => ['status' => AttendanceStatus::Present]);
    }

    public function alpha(): static
    {
        return $this->state(fn (array $attributes) => ['status' => AttendanceStatus::Alpha]);
    }
}
