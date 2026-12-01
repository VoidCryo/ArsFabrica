<?php

namespace App\Http\Requests\Admins;

use App\Concerns\AccountValidationRules;
use App\Concerns\ProfileValidationRules;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rules\Password;

class MentorUpdateRequest extends FormRequest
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
            "email" => $this->emailRules($this->route("mentor")?->id),
            "password" => [
                "nullable",
                "string",
                Password::default(),
                "confirmed",
            ],
            "fullname" => $this->fullnameRules(),
            "bio" => $this->bioRules(),
            "birthday" => $this->birthdayRules(),
            "phone_number" => $this->phoneNumberRules(),
            "avatar" => $this->avatarRules(),
        ];
    }

    protected function prepareForValidation(): void
    {
        if ($this->phone_number) {
            $this->merge([
                "phone_number" => $this->normalizePhoneNumber(
                    $this->phone_number,
                ),
            ]);
        }
    }

    protected function normalizePhoneNumber(string $number): string
    {
        $clean = preg_replace("/[\s\-]+/", "", $number);

        if (str_starts_with($clean, "+62")) {
            $clean = substr($clean, 1);
        } elseif (str_starts_with($clean, "0")) {
            $clean = "62" . substr($clean, 1);
        }

        return $clean;
    }
}
