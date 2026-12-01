<?php

namespace App\Concerns;

use App\Enum\ProfileGrade;
use App\Enum\ProfileMajor;
use App\Enum\UserRole;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\File;

trait ProfileValidationRules
{
    protected function profileRules(): array
    {
        $isStudent = $this->user()?->role === UserRole::Student;

        return [
            "avatar" => $this->avatarRules(),
            "fullname" => $this->fullnameRules(),
            "bio" => $this->bioRules(),
            "grade" => $isStudent
                ? $this->gradeRules()
                : ["nullable", Rule::enum(ProfileGrade::class)],
            "major" => $isStudent
                ? $this->majorRules()
                : ["nullable", Rule::enum(ProfileMajor::class)],
            "birthday" => $this->birthdayRules(),
            "phone_number" => $this->phoneNumberRules(),
        ];
    }

    protected function avatarRules(): array
    {
        return ["nullable", File::image()->max("5mb")];
    }

    protected function fullnameRules(): array
    {
        return ["required", "string", "max:255"];
    }

    protected function bioRules(): array
    {
        return ["nullable", "string", "max:255"];
    }

    protected function gradeRules(): array
    {
        return ["required", Rule::enum(ProfileGrade::class)];
    }

    protected function majorRules(): array
    {
        return ["required", Rule::enum(ProfileMajor::class)];
    }

    protected function birthdayRules(): array
    {
        return ["required", "date_format:Y-m-d"];
    }

    protected function phoneNumberRules(): array
    {
        return ["required", "string", 'regex:/^(\+62|62|0)8[1-9][0-9]{7,11}$/'];
    }
}
