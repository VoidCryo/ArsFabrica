<?php

namespace App\Http\Requests\Mentor;

use App\Models\ExtracurricularMedia;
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
            "description" => ["required", "string"],
            "schedule_info" => ["nullable", "string", "max:255"],
            "photos" => [
                "nullable",
                "array",
                function ($attribute, $value, $fail) {
                    $extracurricularId = $this->user()
                        ->extracurriculars()
                        ->value("extracurricular_id");

                    $existing = $extracurricularId
                        ? ExtracurricularMedia::query()
                            ->where("extracurricular_id", $extracurricularId)
                            ->count()
                        : 0;

                    if ($existing + count($value ?? []) > 5) {
                        $fail(__("Maximum 5 photos per extracurricular."));
                    }
                },
            ],
            "photos.*" => File::image()->max("5mb"),
        ];
    }
}
