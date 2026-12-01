<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Services\Attendance\AttendanceService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Throwable;

class AttendanceController extends Controller
{
    public function __construct(protected AttendanceService $attendances) {}

    public function index(Request $request)
    {
        try {
            $attendances = $this->attendances->paginateForStudent(
                $request->user(),
            );
        } catch (Throwable $e) {
            report($e);

            Inertia::flash("toast", [
                "type" => "error",
                "message" => __("Failed to load attendance history."),
            ]);

            $attendances = collect();
        }

        return Inertia::render("student/attendance", [
            "attendances" => $attendances,
        ]);
    }
}
