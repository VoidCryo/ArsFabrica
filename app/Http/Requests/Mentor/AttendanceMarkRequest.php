<?php

namespace App\Http\Requests\Mentor;

use App\Enum\AttendanceStatus;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class AttendanceMarkRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            "registration_id" => ["required", "integer"],
            "schedule_id" => ["required", "integer"],
            "status" => ["required", Rule::enum(AttendanceStatus::class)],
        ];
    }
}
