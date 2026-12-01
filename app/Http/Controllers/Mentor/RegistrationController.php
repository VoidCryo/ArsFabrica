<?php

namespace App\Http\Controllers\Mentor;

use App\Http\Controllers\Controller;
use App\Models\Registration;
use App\Services\Registration\RegistrationService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;
use Throwable;

class RegistrationController extends Controller
{
    public function __construct(protected RegistrationService $registrations) {}

    public function index(Request $request)
    {
        $term = $request->input("search");

        try {
            $registrations = $this->registrations->paginatePendingForMentor(
                $request->user(),
                $term,
            );
        } catch (HttpExceptionInterface $e) {
            throw $e;
        } catch (Throwable $e) {
            report($e);

            Inertia::flash("toast", [
                "type" => "error",
                "message" => __("Failed to load registrations."),
            ]);

            $registrations = collect();
        }

        return Inertia::render("mentor/registration", [
            "registrations" => $registrations,
            "filters" => [
                "search" => $term,
            ],
        ]);
    }

    public function accept(Request $request, Registration $registration)
    {
        $this->registrations->ensureOwns($request->user(), $registration);

        return $this->runAction(
            fn() => $this->registrations->accept($registration),
            __("Registration accepted."),
            __("Failed to accept registration."),
        );
    }

    public function reject(Request $request, Registration $registration)
    {
        $this->registrations->ensureOwns($request->user(), $registration);

        return $this->runAction(
            fn() => $this->registrations->reject($registration),
            __("Registration rejected."),
            __("Failed to reject registration."),
        );
    }
}
