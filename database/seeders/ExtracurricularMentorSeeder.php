<?php

namespace Database\Seeders;

use App\Enum\UserRole;
use App\Models\Extracurricular;
use App\Models\ExtracurricularMentor;
use App\Models\User;
use Illuminate\Database\Seeder;

class ExtracurricularMentorSeeder extends Seeder
{
    public function run(): void
    {
        $mentors = User::query()->byRole(UserRole::Mentor)->orderBy('id')->get();
        $extracurriculars = Extracurricular::query()->orderBy('id')->get();
    
        if ($mentors->isEmpty() || $extracurriculars->isEmpty()) {
            return;
        }
    
        $mentors->each(function (User $mentor, int $index) use ($extracurriculars) {
            $extracurricular = $extracurriculars[$index % $extracurriculars->count()];
    
            ExtracurricularMentor::updateOrCreate(
                ['user_id' => $mentor->id],
                ['extracurricular_id' => $extracurricular->id],
            );
        });
    }
}
