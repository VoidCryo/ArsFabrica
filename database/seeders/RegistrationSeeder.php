<?php

namespace Database\Seeders;

use App\Enum\RegistrationStatus;
use App\Enum\UserRole;
use App\Models\Extracurricular;
use App\Models\Registration;
use App\Models\User;
use Illuminate\Database\Seeder;

class RegistrationSeeder extends Seeder
{
    public function run(): void
    {
        $students = User::query()->byRole(UserRole::Student)->orderBy('id')->get();
        $extracurriculars = Extracurricular::query()->orderBy('id')->get();

        if ($students->isEmpty() || $extracurriculars->isEmpty()) {
            return;
        }

        $students->each(function (User $student) use ($extracurriculars) {
            if ($student->email === UserSeeder::STUDENT_EMAIL) {
                $this->registerFixedStudent($student, $extracurriculars->take(3)->values());

                return;
            }

            $extracurriculars
                ->random(min(fake()->numberBetween(1, 3), $extracurriculars->count()))
                ->each(function (Extracurricular $extracurricular) use ($student) {
                    Registration::factory()
                        ->for($extracurricular)
                        ->create(['user_id' => $student->id]);
                });
        });
    }

    private function registerFixedStudent(User $student, $extracurriculars): void
    {
        $statuses = [
            RegistrationStatus::Accepted,
            RegistrationStatus::Pending,
            RegistrationStatus::Rejected,
        ];

        foreach ($extracurriculars as $i => $extracurricular) {
            Registration::factory()
                ->for($extracurricular)
                ->create([
                    'user_id' => $student->id,
                    'status' => $statuses[$i],
                ]);
        }
    }
}
