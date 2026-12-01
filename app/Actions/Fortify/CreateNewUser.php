<?php

namespace App\Actions\Fortify;

use App\Concerns\PasswordValidationRules;
use App\Concerns\AccountValidationRules;
use App\Enum\UserRole;
use App\Models\User;
use Illuminate\Support\Facades\Validator;
use Laravel\Fortify\Contracts\CreatesNewUsers;

class CreateNewUser implements CreatesNewUsers
{
    use PasswordValidationRules, AccountValidationRules;

    public function create(array $input): User
    {
        Validator::make($input, [
            ...$this->accountRules(),
            "password" => $this->passwordRules(),
        ])->validate();

        return User::create([
            "name" => $input["name"],
            "email" => $input["email"],
            "password" => $input["password"],
            "role" => UserRole::Student,
        ]);
    }
}
