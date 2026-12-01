<?php

namespace Database\Seeders;

use App\Enum\ProfileGrade;
use App\Enum\ProfileMajor;
use App\Models\Profile;
use App\Models\User;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    public const ADMIN_EMAIL = 'admin@fabrica.ars';
    public const MENTOR_EMAIL = 'mentor@fabrica.ars';
    public const STUDENT_EMAIL = 'student@fabrica.ars';

    public function run(): void
    {
        $admin = User::factory()->admin()->create([
            'name' => 'Admin',
            'email' => self::ADMIN_EMAIL,
            'password' => '12345678',
        ]);

        $mentor = User::factory()->mentor()->create([
            'name' => 'Mentor',
            'email' => self::MENTOR_EMAIL,
            'password' => '12345678',
        ]);

        $student = User::factory()->student()->create([
            'name' => 'Student',
            'email' => self::STUDENT_EMAIL,
            'password' => '12345678',
        ]);

        Profile::factory()->admin()->for($admin)->create([
            'fullname' => 'Admin',
            'birthday' => '1990-01-01',
        ]);

        Profile::factory()->mentor()->for($mentor)->create([
            'fullname' => 'Mentor',
            'birthday' => '1992-05-10',
        ]);

        Profile::factory()->student()->for($student)->create([
            'fullname' => 'Student',
            'grade' => ProfileGrade::X,
            'major' => ProfileMajor::PPLG,
            'birthday' => '2007-08-17',
        ]);

        User::factory()->mentor()->withProfile()->count(25)->create();
        User::factory()->student()->withProfile()->count(280)->create();
    }
}
