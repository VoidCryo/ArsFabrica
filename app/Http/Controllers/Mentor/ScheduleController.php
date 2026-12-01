<?php

namespace App\Http\Controllers\Mentor;

use App\Data\ScheduleData;
use App\Http\Controllers\Controller;
use App\Http\Requests\Mentor\ScheduleCreateRequest;
use App\Http\Requests\Mentor\ScheduleUpdateRequest;
use App\Models\Schedule;
use App\Services\ExtracurricularMentor\ExtracurricularMentorService;
use App\Services\Schedule\ScheduleService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;
use Throwable;

class ScheduleController extends Controller
{
    public function __construct(
        protected ScheduleService $schedules,
        protected ExtracurricularMentorService $extracurricularMentors,
    ) {}

    public function index(Request $request)
    {
        $term = $request->input("search");

        try {
            $schedules = $this->schedules->paginateForMentor(
                $request->user(),
                $term,
            );
        } catch (HttpExceptionInterface $e) {
            throw $e;
        } catch (Throwable $e) {
            report($e);

            Inertia::flash("toast", [
                "type" => "error",
                "message" => __("Failed to load schedules."),
            ]);

            $schedules = collect();
        }

        return Inertia::render("mentor/schedule", [
            "schedules" => $schedules,
            "filters" => [
                "search" => $term,
            ],
        ]);
    }

    public function store(ScheduleCreateRequest $request)
    {
        $mentor = $request->user();

        $this->extracurricularMentors->extracurricularIdOrFail($mentor);

        $validated = $request->validated();

        return $this->runAction(
            fn() => $this->schedules->create(
                $mentor,
                ScheduleData::from($validated),
            ),
            __("Schedule created."),
            __("Schedule failed to create."),
        );
    }

    public function update(ScheduleUpdateRequest $request, Schedule $schedule)
    {
        $this->schedules->ensureOwns($request->user(), $schedule);

        $validated = $request->validated();

        return $this->runAction(
            fn() => $this->schedules->update(
                $schedule,
                ScheduleData::from($validated),
            ),
            __("Schedule updated."),
            __("Schedule failed to update."),
        );
    }

    public function destroy(Request $request, Schedule $schedule)
    {
        $this->schedules->ensureOwns($request->user(), $schedule);

        return $this->runAction(
            fn() => $this->schedules->delete($schedule),
            __("Schedule deleted."),
            __("Schedule failed to delete."),
        );
    }
}
