<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Models\Extracurricular;
use App\Services\Registration\RegistrationService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Throwable;

class RegistrationController extends Controller
{
    public function __construct(protected RegistrationService $registrations) {}

    public function store(Request $request, Extracurricular $extracurricular)
    {
        try {
            $registered = (bool) $this->registrations->register(
                $request->user(),
                $extracurricular,
            );
        } catch (Throwable $e) {
            report($e);

            Inertia::flash("toast", [
                "type" => "error",
                "message" => __("Failed to submit registration."),
            ]);

            return back();
        }

        Inertia::flash("toast", [
            "type" => $registered ? "success" : "error",
            "message" => $registered
                ? __("Registration submitted, waiting for approval.")
                : __(
                    "You already have an active registration for this extracurricular.",
                ),
        ]);

        return back();
    }
}
