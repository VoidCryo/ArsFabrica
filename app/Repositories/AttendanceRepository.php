<?php

namespace App\Repositories;

use App\Data\AttendanceData;
use App\Enum\AttendanceStatus;
use App\Models\Attendance;
use App\Repositories\Contracts\AttendanceRepositoryInterface;
use Carbon\CarbonInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Collection as SupportCollection;
use Override;

class AttendanceRepository extends BaseRepository implements
    AttendanceRepositoryInterface
{
    public function __construct(Attendance $model)
    {
        parent::__construct($model);
    }

    public function updateOrCreateFor(AttendanceData $data): Attendance
    {
        return $this->model
            ->newQuery()
            ->updateOrCreate(
                [
                    "registration_id" => $data->registration_id,
                    "schedule_id" => $data->schedule_id,
                ],
                ["status" => $data->status],
            );
    }

    public function countByStatusThisWeekForExtracurriculars(
        array $extracurricularIds,
    ): array {
        $counts = $this->model
            ->newQuery()
            ->whereHas(
                "schedule",
                fn($query) => $query
                    ->whereIn("extracurricular_id", $extracurricularIds)
                    ->whereBetween("date", [
                        now()->startOfWeek()->toDateString(),
                        now()->endOfWeek()->toDateString(),
                    ]),
            )
            ->selectRaw("status, count(*) as total")
            ->groupBy("status")
            ->pluck("total", "status");

        return $this->normalizeStatusCounts($counts);
    }

    public function countPerMonthForExtracurriculars(
        array $extracurricularIds,
        CarbonInterface $since,
    ): array {
        return $this->model
            ->newQuery()
            ->whereHas("schedule", function ($query) use (
                $extracurricularIds,
                $since,
            ) {
                $query
                    ->whereIn("extracurricular_id", $extracurricularIds)
                    ->whereDate("date", ">=", $since);
            })
            ->with("schedule:id,date")
            ->get(["id", "schedule_id"])
            ->groupBy(
                fn($attendance) => $attendance->schedule?->date?->format("Y-m"),
            )
            ->map(fn($group) => $group->count())
            ->all();
    }

    public function countByStatusForStudent(int $studentId): array
    {
        $counts = $this->model
            ->newQuery()
            ->whereHas(
                "registration",
                fn($query) => $query->forStudent($studentId),
            )
            ->selectRaw("status, count(*) as total")
            ->groupBy("status")
            ->pluck("total", "status");

        return $this->normalizeStatusCounts($counts);
    }

    public function paginateForStudent(
        int $studentId,
        int $limit = 15,
    ): LengthAwarePaginator {
        return $this->model
            ->newQuery()
            ->with([
                "schedule:id,extracurricular_id,title,date,day",
                "schedule.extracurricular:id,name",
            ])
            ->whereHas(
                "registration",
                fn($query) => $query->where("user_id", $studentId),
            )
            ->latest("created_at")
            ->paginate($limit)
            ->withQueryString();
    }

    public function latestForStudent(int $studentId, int $limit = 5): Collection
    {
        return $this->model
            ->newQuery()
            ->with([
                "schedule:id,title,extracurricular_id,date",
                "schedule.extracurricular:id,name",
            ])
            ->whereHas(
                "registration",
                fn($query) => $query->forStudent($studentId),
            )
            ->latest()
            ->take($limit)
            ->get([
                "id",
                "registration_id",
                "schedule_id",
                "status",
                "created_at",
            ]);
    }

    protected function normalizeStatusCounts(SupportCollection $counts): array
    {
        return [
            "present" => (int) ($counts[AttendanceStatus::Present->value] ?? 0),
            "alpha" => (int) ($counts[AttendanceStatus::Alpha->value] ?? 0),
            "sick" => (int) ($counts[AttendanceStatus::Sick->value] ?? 0),
            "permission" =>
                (int) ($counts[AttendanceStatus::Permission->value] ?? 0),
        ];
    }
}
