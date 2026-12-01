<?php

namespace App\Http\Controllers\Mentor;

use App\Data\AttendanceData;
use App\Http\Controllers\Controller;
use App\Http\Requests\Mentor\AttendanceMarkRequest;
use App\Services\Attendance\AttendanceService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;
use Throwable;

class AttendanceController extends Controller
{
    public function __construct(protected AttendanceService $attendances) {}

    public function index(Request $request)
    {
        try {
            $data = $this->attendances->getRosterData(
                $request->user(),
                $request->integer("schedule") ?: null,
            );
        } catch (HttpExceptionInterface $e) {
            throw $e;
        } catch (Throwable $e) {
            report($e);

            Inertia::flash("toast", [
                "type" => "error",
                "message" => __("Failed to load attendance data."),
            ]);

            $data = [
                "schedules" => collect(),
                "roster" => collect(),
                "scheduleId" => null,
            ];
        }

        return Inertia::render("mentor/attendance", [
            "schedules" => $data["schedules"],
            "roster" => $data["roster"],
            "filters" => [
                "schedule" => $data["scheduleId"],
            ],
        ]);
    }

    public function store(AttendanceMarkRequest $request)
    {
        $validated = $request->validated();

        $this->attendances->ensureCanMark(
            $request->user(),
            (int) $validated["schedule_id"],
            (int) $validated["registration_id"],
        );

        return $this->runAction(
            fn() => $this->attendances->mark(AttendanceData::from($validated)),
            __("Attendance saved."),
            __("Failed to save attendance."),
        );
    }
}
