<?php

namespace App\Http\Requests\Settings;

use App\Concerns\AccountValidationRules;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class AccountUpdateRequest extends FormRequest
{
    use AccountValidationRules;

    public function rules(): array
    {
        return $this->accountRules($this->user()->id);
    }
}
