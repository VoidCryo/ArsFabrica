<?php

namespace App\Repositories\Contracts;

use Illuminate\Contracts\Pagination\LengthAwarePaginator;

interface ExtracurricularMentorRepositoryInterface extends
    BaseRepositoryInterface
{
    function paginateWithRelations(
        ?string $term = null,
        int $limit = 10,
    ): LengthAwarePaginator;

    function getExtracurricularIdsByUser(int $userId): array;

    function findExtracurricularIdByUser(int $userId): ?int;
}
