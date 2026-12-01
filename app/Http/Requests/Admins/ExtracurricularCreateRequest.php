<?php

namespace App\Http\Requests\Admins;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rules\File;

class ExtracurricularCreateRequest extends FormRequest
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
            "photos" => ["nullable", "array", "max:5"],
            "photos.*" => File::image()->max("5mb"),
        ];
    }
}
