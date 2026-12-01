<?php

namespace App\Http\Controllers\Mentor;

use App\Http\Controllers\Controller;
use App\Services\Mentor\MentorDashboardService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Throwable;

class MentorDashboardController extends Controller
{
    public function __construct(protected MentorDashboardService $dashboard) {}

    public function index(Request $request)
    {
        try {
            $props = $this->dashboard->getDashboardData($request->user());
        } catch (Throwable $e) {
            report($e);

            Inertia::flash("toast", [
                "type" => "error",
                "message" => __("Failed to load dashboard data."),
            ]);

            $props = $this->dashboard->emptyDashboardData();
        }

        return Inertia::render("mentor/dashboard", $props);
    }
}
