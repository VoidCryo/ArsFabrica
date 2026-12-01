<?php

namespace App\Http\Controllers\Settings;

use App\Http\Controllers\Controller;
use App\Http\Requests\Settings\AccountDeleteRequest;
use App\Http\Requests\Settings\AccountUpdateRequest;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;
use Throwable;

class AccountController extends Controller
{
    public function edit(Request $request): Response
    {
        return Inertia::render("settings/account", [
            "mustVerifyEmail" => $request->user() instanceof MustVerifyEmail,
            "status" => $request->session()->get("status"),
        ]);
    }

    public function update(AccountUpdateRequest $request): RedirectResponse
    {
        try {
            $request->user()->fill($request->validated());

            if ($request->user()->isDirty("email")) {
                $request->user()->email_verified_at = null;
            }

            $request->user()->save();
        } catch (Throwable $e) {
            report($e);

            Inertia::flash("toast", [
                "type" => "error",
                "message" => __("Failed to update account."),
            ]);

            return back();
        }

        Inertia::flash("toast", [
            "type" => "success",
            "message" => __("Account updated."),
        ]);

        return to_route("account.edit");
    }

    public function destroy(AccountDeleteRequest $request): RedirectResponse
    {
        try {
            $user = $request->user();

            Auth::logout();

            $user->delete();

            $request->session()->invalidate();
            $request->session()->regenerateToken();
        } catch (Throwable $e) {
            report($e);

            Inertia::flash("toast", [
                "type" => "error",
                "message" => __("Failed to delete account."),
            ]);

            return back();
        }

        return redirect("/");
    }
}
