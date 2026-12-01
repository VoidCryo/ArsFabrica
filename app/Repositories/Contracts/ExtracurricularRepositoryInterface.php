<?php

namespace App\Repositories\Contracts;

use App\Models\Extracurricular;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

interface ExtracurricularRepositoryInterface extends BaseRepositoryInterface
{
    function count(): int;

    function paginateWithMedia(
        ?string $term = null,
        int $limit = 10,
    ): LengthAwarePaginator;

    function paginateForListing(
        ?string $term = null,
        int $limit = 9,
        ?string $sort = null,
    ): LengthAwarePaginator;

    function latestForHome(int $limit = 6): Collection;

    function getRankedByAcceptedStudents(): Collection;

    function findDetail(int $id): ?Extracurricular;
}
