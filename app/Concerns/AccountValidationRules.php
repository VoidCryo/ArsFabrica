<?php

namespace App\Concerns;

use App\Enum\UserRole;
use App\Models\User;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Validation\Rule;

trait AccountValidationRules
{
    protected function accountRules(?int $userId = null): array
    {
        return [
            "name" => $this->nameRules(),
            "email" => $this->emailRules($userId),
        ];
    }

    protected function nameRules(): array
    {
        return ["required", "string", "max:255"];
    }

    protected function emailRules(?int $userId = null): array
    {
        return [
            "required",
            "string",
            "email",
            "regex:/^[a-zA-Z0-9._%+-]+@fabrica\.ars$/",
            "max:255",
            $userId === null
                ? Rule::unique(User::class)
                : Rule::unique(User::class)->ignore($userId),
        ];
    }

    protected function roleRules(): array
    {
        return ["required", Rule::enum(UserRole::class)];
    }
}
