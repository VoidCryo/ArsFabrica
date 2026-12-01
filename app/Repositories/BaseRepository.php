<?php

namespace App\Repositories;

use App\Repositories\Contracts\BaseRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Model;

abstract class BaseRepository implements BaseRepositoryInterface
{
    public function __construct(protected Model $model) {}

    public function paginate(
        int $limit = 10,
        array $relations = [],
    ): LengthAwarePaginator {
        return $this->model
            ->newQuery()
            ->with($relations)
            ->latest()
            ->paginate($limit)
            ->withQueryString();
    }

    public function findById(int $id, array $relations = []): ?Model
    {
        return $this->model->newQuery()->with($relations)->find($id);
    }

    public function create(array $data): Model
    {
        return $this->model->newQuery()->create($data);
    }

    public function update(int $id, array $data): bool
    {
        $record = $this->model->newQuery()->find($id);

        return $record ? $record->update($data) : false;
    }

    public function delete(int $id): bool
    {
        $record = $this->model->newQuery()->find($id);

        return $record ? (bool) $record->delete() : false;
    }
}
