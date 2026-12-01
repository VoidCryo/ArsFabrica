<?php

namespace App\Repositories;

use App\Enum\ProfileGrade;
use App\Enum\ProfileMajor;
use App\Enum\RegistrationStatus;
use App\Models\Registration;
use App\Repositories\Contracts\RegistrationRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

class RegistrationRepository extends BaseRepository implements
    RegistrationRepositoryInterface
{
    public function __construct(Registration $model)
    {
        parent::__construct($model);
    }

    public function countByStatus(
        RegistrationStatus $status,
        ?array $extracurricularIds = null,
    ): int {
        return $this->model
            ->newQuery()
            ->when(
                $extracurricularIds !== null,
                fn($query) => $query->whereIn(
                    "extracurricular_id",
                    $extracurricularIds,
                ),
            )
            ->byStatus($status)
            ->count();
    }

    public function latestWithRelations(
        int $limit = 5,
        ?array $extracurricularIds = null,
    ): Collection {
        return $this->model
            ->newQuery()
            ->when(
                $extracurricularIds !== null,
                fn($query) => $query->whereIn(
                    "extracurricular_id",
                    $extracurricularIds,
                ),
            )
            ->with(["student:id,name", "extracurricular:id,name"])
            ->latest()
            ->take($limit)
            ->get([
                "id",
                "user_id",
                "extracurricular_id",
                "status",
                "created_at",
            ]);
    }

    public function paginateByExtracurricular(
        int $extracurricularId,
        RegistrationStatus $status,
        ?string $term = null,
        int $limit = 10,
        ?ProfileGrade $grade = null,
        ?ProfileMajor $major = null,
    ): LengthAwarePaginator {
        return $this->model
            ->newQuery()
            ->with(["student:id,name,email", "student.profile"])
            ->where("extracurricular_id", $extracurricularId)
            ->byStatus($status)
            ->when($term, function ($query) use ($term) {
                $query->whereHas("student", function ($query) use ($term) {
                    $query
                        ->where("name", "like", "%{$term}%")
                        ->orWhere("email", "like", "%{$term}%");
                });
            })
            ->when($grade || $major, function ($query) use ($grade, $major) {
                $query->whereHas("student.profile", function ($query) use (
                    $grade,
                    $major,
                ) {
                    $query->when(
                        $grade,
                        fn($query) => $query->where("grade", $grade),
                    );
                    $query->when(
                        $major,
                        fn($query) => $query->where("major", $major),
                    );
                });
            })
            ->latest()
            ->paginate($limit)
            ->withQueryString();
    }

    public function getAcceptedRoster(
        int $extracurricularId,
        int $scheduleId,
    ): Collection {
        return $this->model
            ->newQuery()
            ->with([
                "student:id,name",
                "attendances" => function ($query) use ($scheduleId) {
                    $query->where("schedule_id", $scheduleId);
                },
            ])
            ->where("extracurricular_id", $extracurricularId)
            ->byStatus(RegistrationStatus::Accepted)
            ->get()
            ->map(function (Registration $registration) {
                $registration->attendance_status = $registration->attendances->first()?->status;

                return $registration;
            });
    }

    public function countByStatusForStudent(int $studentId): array
    {
        $counts = $this->model
            ->newQuery()
            ->forStudent($studentId)
            ->selectRaw("status, count(*) as total")
            ->groupBy("status")
            ->pluck("total", "status");

        return [
            "pending" =>
                (int) ($counts[RegistrationStatus::Pending->value] ?? 0),
            "rejected" =>
                (int) ($counts[RegistrationStatus::Rejected->value] ?? 0),
            "accepted" =>
                (int) ($counts[RegistrationStatus::Accepted->value] ?? 0),
        ];
    }

    public function hasActiveRegistration(
        int $studentId,
        int $extracurricularId,
    ): bool {
        return $this->model
            ->newQuery()
            ->forStudent($studentId)
            ->where("extracurricular_id", $extracurricularId)
            ->whereIn("status", [
                RegistrationStatus::Pending,
                RegistrationStatus::Accepted,
            ])
            ->exists();
    }

    public function findLatestForStudent(
        int $studentId,
        int $extracurricularId,
    ): ?Registration {
        return $this->model
            ->newQuery()
            ->forStudent($studentId)
            ->where("extracurricular_id", $extracurricularId)
            ->latest()
            ->first(["id", "status"]);
    }

    public function getLatestForStudentKeyedByExtracurricular(
        int $studentId,
        array $extracurricularIds,
    ): Collection {
        return $this->model
            ->newQuery()
            ->forStudent($studentId)
            ->whereIn("extracurricular_id", $extracurricularIds)
            ->latest()
            ->get(["id", "extracurricular_id", "status"])
            ->unique("extracurricular_id")
            ->keyBy("extracurricular_id");
    }
}
