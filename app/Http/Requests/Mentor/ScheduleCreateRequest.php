<?php

namespace App\Http\Requests\Mentor;

use App\Enum\ScheduleDay;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ScheduleCreateRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            "title" => ["required", "string", "max:255"],
            "day" => ["required", Rule::enum(ScheduleDay::class)],
            "start_time" => ["required", "date_format:H:i"],
            "end_time" => ["required", "date_format:H:i", "after:start_time"],
            "date" => ["nullable", "date_format:Y-m-d", "after_or_equal:today"],
        ];
    }
}
