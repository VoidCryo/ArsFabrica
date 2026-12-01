<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        $this->call([
            UserSeeder::class,
            ExtracurricularSeeder::class,
            ExtracurricularMentorSeeder::class,
            ScheduleSeeder::class,
            RegistrationSeeder::class,
            AttendanceSeeder::class,
        ]);
    }
}
