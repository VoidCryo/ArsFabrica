<?php

namespace App\Http\Requests\Admins;

use App\Concerns\AccountValidationRules;
use App\Concerns\ProfileValidationRules;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rules\Password;

class StudentUpdateRequest extends FormRequest
{
    use AccountValidationRules, ProfileValidationRules;

    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            "name" => $this->nameRules(),
            "email" => $this->emailRules($this->route("student")?->id),
            "password" => [
                "nullable",
                "string",
                Password::default(),
                "confirmed",
            ],
            "fullname" => $this->fullnameRules(),
            "bio" => $this->bioRules(),
            "grade" => $this->gradeRules(),
            "major" => $this->majorRules(),
            "birthday" => $this->birthdayRules(),
            "phone_number" => $this->phoneNumberRules(),
            "avatar" => $this->avatarRules(),
        ];
    }
}
