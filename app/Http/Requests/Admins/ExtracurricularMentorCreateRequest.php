<?php

namespace App\Http\Requests\Admins;

use App\Enum\UserRole;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ExtracurricularMentorCreateRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            "user_id" => [
                "required",
                Rule::exists("users", "id")->where(
                    "role",
                    UserRole::Mentor->value,
                ),
                Rule::unique("extracurricular_mentors", "user_id")->where(
                    fn($query) => $query->where(
                        "extracurricular_id",
                        $this->input("extracurricular_id"),
                    ),
                ),
            ],
            "extracurricular_id" => ["required", "exists:extracurriculars,id"],
        ];
    }

    public function messages(): array
    {
        return [
            "user_id.unique" =>
                "Pembimbing ini sudah ditugaskan pada ekstrakulikuler tersebut.",
        ];
    }
}
