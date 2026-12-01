<?php

namespace App\Services\Attendance;

use App\Data\AttendanceData;
use App\Enum\AttendanceStatus;
use App\Models\User;
use App\Repositories\Contracts\AttendanceRepositoryInterface;
use App\Repositories\Contracts\RegistrationRepositoryInterface;
use App\Repositories\Contracts\ScheduleRepositoryInterface;
use App\Services\ExtracurricularMentor\ExtracurricularMentorService;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class AttendanceService
{
    public function __construct(
        protected AttendanceRepositoryInterface $attendances,
        protected ScheduleRepositoryInterface $schedules,
        protected RegistrationRepositoryInterface $registrations,
        protected ExtracurricularMentorService $mentorService,
    ) {}

    public function getRosterData(User $mentor, ?int $scheduleId = null): array
    {
        $extracurricularId = $this->mentorService->extracurricularIdOrFail(
            $mentor,
        );

        $schedules = $this->schedules->getByExtracurricular($extracurricularId);

        $scheduleId = $scheduleId ?: $schedules->first()?->id;

        $roster = $scheduleId
            ? $this->registrations->getAcceptedRoster(
                $extracurricularId,
                $scheduleId,
            )
            : collect();

        return [
            "schedules" => $schedules,
            "roster" => $roster,
            "scheduleId" => $scheduleId,
        ];
    }

    public function ensureCanMark(
        User $mentor,
        int $scheduleId,
        int $registrationId,
    ): void {
        $extracurricularId = $this->mentorService->extracurricularIdOrFail(
            $mentor,
        );

        $schedule = $this->schedules->findById($scheduleId);
        $registration = $this->registrations->findById($registrationId);

        if (
            !$schedule ||
            $schedule->extracurricular_id !== $extracurricularId ||
            !$registration ||
            $registration->extracurricular_id !== $extracurricularId
        ) {
            abort(403);
        }
    }

    public function mark(AttendanceData $data): bool
    {
        return (bool) $this->attendances->updateOrCreateFor($data);
    }

    public function paginateForStudent(User $student): LengthAwarePaginator
    {
        return $this->attendances->paginateForStudent($student->id);
    }
}
