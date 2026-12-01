<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Services\Student\StudentDashboardService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Throwable;

class StudentDashboardController extends Controller
{
    public function __construct(protected StudentDashboardService $dashboard) {}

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

        return Inertia::render("student/dashboard", $props);
    }
}
