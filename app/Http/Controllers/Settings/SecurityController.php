<?php

namespace App\Http\Controllers\Settings;

use App\Http\Controllers\Controller;
use App\Http\Requests\Settings\PasswordUpdateRequest;
use App\Http\Requests\Settings\TwoFactorAuthenticationRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;
use Inertia\Response;

class SecurityController extends Controller
{
    public function edit(TwoFactorAuthenticationRequest $request): Response
    {
        $props = [
            "passwordRules" => Password::defaults()->toPasswordRulesString(),
        ];

        return Inertia::render("settings/security", $props);
    }

    public function update(PasswordUpdateRequest $request): RedirectResponse
    {
        return $this->runAction(
            fn() => $request
                ->user()
                ->update(["password" => $request->password]),
            __("Password updated."),
            __("Failed to update password."),
        );
    }
}
