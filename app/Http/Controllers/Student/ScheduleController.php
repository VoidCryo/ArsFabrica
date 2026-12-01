<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Services\Schedule\ScheduleService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Throwable;

class ScheduleController extends Controller
{
    public function __construct(protected ScheduleService $schedules) {}

    public function index(Request $request)
    {
        $term = $request->input("search");

        try {
            $schedules = $this->schedules->paginateForStudent(
                $request->user(),
                $term,
            );
            $calendarSchedules = $this->schedules->allForStudent(
                $request->user(),
            );
        } catch (Throwable $e) {
            report($e);

            Inertia::flash("toast", [
                "type" => "error",
                "message" => __("Failed to load schedules."),
            ]);

            $schedules = collect();
            $calendarSchedules = collect();
        }

        return Inertia::render("student/schedule", [
            "schedules" => $schedules,
            "calendarSchedules" => $calendarSchedules,
            "filters" => [
                "search" => $term,
            ],
        ]);
    }
}
