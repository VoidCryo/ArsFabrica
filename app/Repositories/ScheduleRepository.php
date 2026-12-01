<?php

namespace App\Repositories;

use App\Enum\RegistrationStatus;
use App\Models\Schedule;
use App\Repositories\Contracts\ScheduleRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

class ScheduleRepository extends BaseRepository implements
    ScheduleRepositoryInterface
{
    public function __construct(Schedule $model)
    {
        parent::__construct($model);
    }

    public function paginateByExtracurricular(
        int $extracurricularId,
        ?string $term = null,
        int $limit = 10,
    ): LengthAwarePaginator {
        return $this->model
            ->newQuery()
            ->where("extracurricular_id", $extracurricularId)
            ->when(
                $term,
                fn($query) => $query->where("title", "like", "%{$term}%"),
            )
            ->orderByRaw("CASE WHEN date IS NULL THEN 0 ELSE 1 END")
            ->orderBy("date", "desc")
            ->orderBy("day")
            ->orderBy("start_time")
            ->paginate($limit)
            ->withQueryString();
    }

    public function paginateForStudent(
        int $studentId,
        ?string $term = null,
        int $limit = 10,
    ): LengthAwarePaginator {
        return $this->model
            ->newQuery()
            ->with("extracurricular:id,name")
            ->whereHas("extracurricular.students", function ($query) use (
                $studentId,
            ) {
                $query
                    ->where("user_id", $studentId)
                    ->byStatus(RegistrationStatus::Accepted);
            })
            ->when(
                $term,
                fn($query) => $query->where("title", "like", "%{$term}%"),
            )
            ->orderBy("day")
            ->orderBy("start_time")
            ->paginate($limit)
            ->withQueryString();
    }

    public function getForStudent(int $studentId): Collection
    {
        return $this->model
            ->newQuery()
            ->with("extracurricular:id,name")
            ->whereHas("extracurricular.students", function ($query) use (
                $studentId,
            ) {
                $query
                    ->where("user_id", $studentId)
                    ->byStatus(RegistrationStatus::Accepted);
            })
            ->orderBy("start_time")
            ->get();
    }

    public function getByExtracurricular(int $extracurricularId): Collection
    {
        return $this->model
            ->newQuery()
            ->where("extracurricular_id", $extracurricularId)
            ->orderByDesc("date")
            ->orderBy("day")
            ->get();
    }
}
