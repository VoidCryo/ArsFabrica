<?php

namespace App\Repositories\Contracts;

use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

interface ScheduleRepositoryInterface extends BaseRepositoryInterface
{
    function paginateByExtracurricular(
        int $extracurricularId,
        ?string $term = null,
        int $limit = 10,
    ): LengthAwarePaginator;

    function paginateForStudent(
        int $studentId,
        ?string $term = null,
        int $limit = 10,
    ): LengthAwarePaginator;

    function getByExtracurricular(int $extracurricularId): Collection;

    function getForStudent(int $studentId): Collection;
}
