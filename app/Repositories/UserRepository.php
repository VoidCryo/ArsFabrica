<?php

namespace App\Repositories;

use App\Enum\ProfileGrade;
use App\Enum\ProfileMajor;
use App\Enum\RegistrationStatus;
use App\Enum\UserRole;
use App\Models\User;
use App\Repositories\Contracts\UserRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

class UserRepository extends BaseRepository implements UserRepositoryInterface
{
    public function __construct(User $model)
    {
        parent::__construct($model);
    }

    public function countByRole(UserRole $role): int
    {
        return $this->model->newQuery()->byRole($role)->count();
    }

    public function paginateByRole(
        UserRole $role,
        ?string $term = null,
        ?bool $hasExtracurricular = null,
        int $limit = 10,
    ): LengthAwarePaginator {
        return $this->model
            ->newQuery()
            ->byRole($role)
            ->with("profile")
            ->when($term, fn($query) => $query->search($term))
            ->when($hasExtracurricular !== null, function ($query) use (
                $hasExtracurricular,
            ) {
                $hasExtracurricular
                    ? $query->whereHas("extracurriculars")
                    : $query->whereDoesntHave("extracurriculars");
            })
            ->latest()
            ->paginate($limit)
            ->withQueryString();
    }

    public function paginateStudents(
        ?string $term = null,
        ?ProfileGrade $grade = null,
        ?ProfileMajor $major = null,
        int $limit = 10,
    ): LengthAwarePaginator {
        return $this->model
            ->newQuery()
            ->byRole(UserRole::Student)
            ->with("profile")
            ->when($term, fn($query) => $query->search($term))
            ->when($grade || $major, function ($query) use ($grade, $major) {
                $query->whereHas("profile", function ($query) use (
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

    public function getAcceptedMembers(int $extracurricularId): Collection
    {
        return $this->model
            ->newQuery()
            ->whereHas("registrations", function ($query) use (
                $extracurricularId,
            ) {
                $query
                    ->where("extracurricular_id", $extracurricularId)
                    ->byStatus(RegistrationStatus::Accepted);
            })
            ->get();
    }

    public function getMentorsOf(int $extracurricularId): Collection
    {
        return $this->model
            ->newQuery()
            ->whereHas("extracurriculars", function ($query) use (
                $extracurricularId,
            ) {
                $query->where("extracurricular_id", $extracurricularId);
            })
            ->get();
    }
}
