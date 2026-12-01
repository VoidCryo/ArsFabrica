<?php

namespace App\Repositories\Contracts;

use App\Data\AttendanceData;
use App\Models\Attendance;
use Carbon\CarbonInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

interface AttendanceRepositoryInterface extends BaseRepositoryInterface
{
    function updateOrCreateFor(AttendanceData $data): Attendance;

    function countByStatusThisWeekForExtracurriculars(
        array $extracurricularIds,
    ): array;

    function countPerMonthForExtracurriculars(
        array $extracurricularIds,
        CarbonInterface $since,
    ): array;

    function countByStatusForStudent(int $studentId): array;

    function paginateForStudent(
        int $studentId,
        int $limit = 15,
    ): LengthAwarePaginator;

    function latestForStudent(int $studentId, int $limit = 5): Collection;
}
