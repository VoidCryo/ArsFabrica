<?php

namespace App\Http\Controllers\Settings;

use App\Data\ProfileData;
use App\Http\Controllers\Controller;
use App\Http\Requests\Settings\ProfileCreateRequest;
use App\Http\Requests\Settings\ProfileUpdateRequest;
use App\Services\Profile\ProfileService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;
use Throwable;

class ProfileController extends Controller
{
    public function __construct(protected ProfileService $profiles) {}

    public function create(): Response
    {
        return Inertia::render("auth/profile");
    }

    public function store(ProfileCreateRequest $request): RedirectResponse
    {
        try {
            $this->profiles->create(
                $request->user(),
                ProfileData::from($request->validated()),
            );
        } catch (Throwable $e) {
            report($e);

            Inertia::flash("toast", [
                "type" => "error",
                "message" => __("Failed to create profile."),
            ]);

            return back();
        }

        Inertia::flash("toast", [
            "type" => "success",
            "message" => __("Profile created."),
        ]);

        return to_route("dashboard");
    }

    public function edit(): Response
    {
        return Inertia::render("settings/profile");
    }

    public function update(ProfileUpdateRequest $request): RedirectResponse
    {
        try {
            $this->profiles->update(
                $request->user(),
                ProfileData::from($request->validated()),
            );
        } catch (Throwable $e) {
            report($e);

            Inertia::flash("toast", [
                "type" => "error",
                "message" => __("Failed to update profile."),
            ]);

            return back();
        }

        Inertia::flash("toast", [
            "type" => "success",
            "message" => __("Profile updated."),
        ]);

        return to_route("profile.edit");
    }
}
