<?php

namespace App\Http\Requests\Admins;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rules\File;

class ExtracurricularUpdateRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            "name" => "required|string",
            "description" => "required|string",
            "schedule_info" => ["nullable", "string", "max:255"],
            "photos" => [
                "nullable",
                "array",
                function ($attribute, $value, $fail) {
                    $extracurricular = $this->route("extracurricular");
                    $existing = $extracurricular?->media()->count() ?? 0;

                    if ($existing + count($value ?? []) > 5) {
                        $fail(__("Maximum 5 photos per extracurricular."));
                    }
                },
            ],
            "photos.*" => File::image()->max("5mb"),
        ];
    }
}
