<?php

namespace App\Repositories;

use App\Models\ExtracurricularMentor;
use App\Repositories\Contracts\ExtracurricularMentorRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class ExtracurricularMentorRepository extends BaseRepository implements
    ExtracurricularMentorRepositoryInterface
{
    public function __construct(ExtracurricularMentor $model)
    {
        parent::__construct($model);
    }

    public function paginateWithRelations(
        ?string $term = null,
        int $limit = 10,
    ): LengthAwarePaginator {
        return $this->model
            ->newQuery()
            ->with("users", "extracurriculars")
            ->when($term, fn($query) => $query->search($term))
            ->latest()
            ->paginate($limit)
            ->withQueryString();
    }

    public function getExtracurricularIdsByUser(int $userId): array
    {
        return $this->model
            ->newQuery()
            ->where("user_id", $userId)
            ->pluck("extracurricular_id")
            ->all();
    }

    public function findExtracurricularIdByUser(int $userId): ?int
    {
        $id = $this->model
            ->newQuery()
            ->where("user_id", $userId)
            ->value("extracurricular_id");

        return $id ? (int) $id : null;
    }
}
