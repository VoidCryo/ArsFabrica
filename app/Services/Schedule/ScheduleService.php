<?php

namespace App\Services\Schedule;

use App\Data\ScheduleData;
use App\Models\Schedule;
use App\Models\User;
use App\Notifications\NewScheduleCreated;
use App\Repositories\Contracts\ScheduleRepositoryInterface;
use App\Repositories\Contracts\UserRepositoryInterface;
use App\Services\ExtracurricularMentor\ExtracurricularMentorService;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\Notification;
use Throwable;

class ScheduleService
{
    public function __construct(
        protected ScheduleRepositoryInterface $schedules,
        protected UserRepositoryInterface $users,
        protected ExtracurricularMentorService $mentorService,
    ) {}

    public function paginateForMentor(
        User $mentor,
        ?string $term = null,
    ): LengthAwarePaginator {
        $extracurricularId = $this->mentorService->extracurricularIdOrFail(
            $mentor,
        );

        return $this->schedules->paginateByExtracurricular(
            $extracurricularId,
            $term,
        );
    }

    public function paginateForStudent(
        User $student,
        ?string $term = null,
    ): LengthAwarePaginator {
        return $this->schedules->paginateForStudent($student->id, $term);
    }

    public function allForStudent(User $student): Collection
    {
        return $this->schedules->getForStudent($student->id);
    }

    public function ensureOwns(User $mentor, Schedule $schedule): void
    {
        if (
            $schedule->extracurricular_id !==
            $this->mentorService->extracurricularIdOrFail($mentor)
        ) {
            abort(403);
        }
    }

    public function create(User $mentor, ScheduleData $data): bool
    {
        $extracurricularId = $this->mentorService->extracurricularIdOrFail(
            $mentor,
        );

        $schedule = $this->schedules->create([
            "extracurricular_id" => $extracurricularId,
            ...$this->payload($data),
        ]);

        if ($schedule) {
            try {
                $members = $this->users->getAcceptedMembers(
                    $schedule->extracurricular_id,
                );

                Notification::send($members, new NewScheduleCreated($schedule));
            } catch (Throwable $e) {
                report($e);
            }
        }

        return (bool) $schedule;
    }

    public function update(Schedule $schedule, ScheduleData $data): bool
    {
        return $this->schedules->update($schedule->id, $this->payload($data));
    }

    public function delete(Schedule $schedule): bool
    {
        return $this->schedules->delete($schedule->id);
    }

    protected function payload(ScheduleData $data): array
    {
        return [
            "title" => $data->title,
            "day" => $data->day,
            "start_time" => $data->start_time->format("H:i"),
            "end_time" => $data->end_time->format("H:i"),
            "date" => $data->date?->format("Y-m-d"),
        ];
    }
}
