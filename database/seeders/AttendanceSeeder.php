<?php

namespace Database\Seeders;

use App\Enum\RegistrationStatus;
use App\Models\Attendance;
use App\Models\Registration;
use Illuminate\Database\Seeder;

class AttendanceSeeder extends Seeder
{
    public function run(): void
    {
        $registrations = Registration::query()
            ->byStatus(RegistrationStatus::Accepted)
            ->with('extracurricular.schedules')
            ->get();

        $registrations->each(function (Registration $registration) {
            $pastSchedules = $registration->extracurricular->schedules
                ->filter(fn ($schedule) => $schedule->date !== null && $schedule->date->isPast());

            $pastSchedules->each(function ($schedule) use ($registration) {
                Attendance::factory()
                    ->for($registration)
                    ->for($schedule)
                    ->create();
            });
        });
    }
}
