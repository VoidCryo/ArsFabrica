<?php

namespace Database\Seeders;

use App\Models\Extracurricular;
use App\Models\Schedule;
use Illuminate\Database\Seeder;

class ScheduleSeeder extends Seeder
{
    public function run(): void
    {
        Extracurricular::all()->each(function (Extracurricular $extracurricular) {
            Schedule::factory()->past()->count(4)->for($extracurricular)->create();

            Schedule::factory()->upcoming()->count(2)->for($extracurricular)->create();

            Schedule::factory()->weekly()->for($extracurricular)->create();
        });
    }
}
