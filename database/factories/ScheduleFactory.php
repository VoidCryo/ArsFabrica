<?php

namespace Database\Factories;

use App\Enum\ScheduleDay;
use App\Models\Extracurricular;
use App\Models\Schedule;
use Carbon\CarbonImmutable;
use Carbon\CarbonInterface;
use Illuminate\Database\Eloquent\Factories\Factory;

class ScheduleFactory extends Factory
{
    public function definition(): array
    {
        $date = fake()->dateTimeBetween('-2 months', '+1 month');

        return [
            'extracurricular_id' => Extracurricular::factory(),
            'title' => fake()->randomElement([
                'Latihan Rutin',
                'Latihan Intensif',
                'Evaluasi Bulanan',
                'Persiapan Lomba',
                'Pertemuan Anggota',
            ]),
            ...$this->timeSlot(),
            ...$this->dateAndDay(CarbonImmutable::instance($date)),
        ];
    }

    public function past(): static
    {
        return $this->state(fn (array $attributes) => $this->dateAndDay(
            now()->subDays(fake()->numberBetween(1, 60)),
        ));
    }

    public function upcoming(): static
    {
        return $this->state(fn (array $attributes) => $this->dateAndDay(
            now()->addDays(fake()->numberBetween(1, 30)),
        ));
    }

    public function weekly(): static
    {
        return $this->state(fn (array $attributes) => [
            'title' => 'Latihan Mingguan',
            'day' => fake()->randomElement(ScheduleDay::cases()),
            'date' => null,
        ]);
    }

    protected function timeSlot(): array
    {
        $startHour = fake()->numberBetween(13, 15);
        $startMinute = fake()->randomElement([0, 30]);

        return [
            'start_time' => sprintf('%02d:%02d:00', $startHour, $startMinute),
            'end_time' => sprintf('%02d:%02d:00', $startHour + 2, $startMinute),
        ];
    }

    protected function dateAndDay(CarbonInterface $date): array
    {
        return [
            'date' => $date->format('Y-m-d'),
            'day' => ScheduleDay::from(strtolower($date->format('l'))),
        ];
    }
}
