<?php

namespace App\Repositories\Contracts;

use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Model;

interface BaseRepositoryInterface
{
    function paginate(int $limit, array $relations): LengthAwarePaginator;

    function findById(int $id, array $relations): ?Model;

    function create(array $data): Model;

    function update(int $id, array $data): bool;

    function delete(int $id): bool;
}
