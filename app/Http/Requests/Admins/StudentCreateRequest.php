<?php

namespace App\Http\Requests\Admins;

use App\Concerns\AccountValidationRules;
use App\Concerns\PasswordValidationRules;
use App\Concerns\ProfileValidationRules;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class StudentCreateRequest extends FormRequest
{
    use AccountValidationRules, PasswordValidationRules, ProfileValidationRules;

    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            "name" => $this->nameRules(),
            "email" => $this->emailRules(),
            "password" => $this->passwordRules(),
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
