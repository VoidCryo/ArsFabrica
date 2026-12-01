<?php

namespace App\Repositories;

use App\Enum\RegistrationStatus;
use App\Models\Extracurricular;
use App\Repositories\Contracts\ExtracurricularRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

class ExtracurricularRepository extends BaseRepository implements
    ExtracurricularRepositoryInterface
{
    public function __construct(Extracurricular $model)
    {
        parent::__construct($model);
    }

    public function count(): int
    {
        return $this->model->newQuery()->count();
    }

    public function paginateWithMedia(
        ?string $term = null,
        int $limit = 10,
    ): LengthAwarePaginator {
        return $this->model
            ->newQuery()
            ->with("media")
            ->when($term, fn($query) => $query->search($term))
            ->latest()
            ->paginate($limit)
            ->withQueryString();
    }

    public function paginateForListing(
        ?string $term = null,
        int $limit = 9,
        ?string $sort = null,
    ): LengthAwarePaginator {
        return $this->model
            ->newQuery()
            ->withCount([
                "students as accepted_count" => function ($query) {
                    $query->byStatus(RegistrationStatus::Accepted);
                },
            ])
            ->with(["media", "mentors.users:id,name"])
            ->when($term, fn($query) => $query->search($term))
            ->when(
                $sort === "popular",
                fn($query) => $query
                    ->orderByDesc("accepted_count")
                    ->orderBy("name"),
            )
            ->when(
                $sort === "name",
                fn($query) => $query->orderBy("name"),
            )
            ->when(
                !in_array($sort, ["popular", "name"], true),
                fn($query) => $query->latest(),
            )
            ->paginate($limit)
            ->withQueryString();
    }

    public function latestForHome(int $limit = 6): Collection
    {
        return $this->model
            ->newQuery()
            ->with("media")
            ->withCount([
                "students as accepted_count" => function ($query) {
                    $query->byStatus(RegistrationStatus::Accepted);
                },
            ])
            ->latest()
            ->limit($limit)
            ->get();
    }

    public function getRankedByAcceptedStudents(): Collection
    {
        return $this->model
            ->newQuery()
            ->withCount([
                "students as accepted_students_count" => function ($query) {
                    $query->where("status", RegistrationStatus::Accepted);
                },
            ])
            ->orderByDesc("accepted_students_count")
            ->get(["id", "name"]);
    }

    public function findDetail(int $id): ?Extracurricular
    {
        return $this->model
            ->newQuery()
            ->with([
                "media",
                "mentors.users:id,name",
                "mentors.users.profile:id,user_id,avatar,fullname,bio,phone_number",
            ])
            ->withCount([
                "students as accepted_count" => function ($query) {
                    $query->byStatus(RegistrationStatus::Accepted);
                },
            ])
            ->find($id);
    }
}
