<?php

namespace App\Repositories\Contracts;

use App\Enum\ProfileGrade;
use App\Enum\ProfileMajor;
use App\Enum\UserRole;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

interface UserRepositoryInterface extends BaseRepositoryInterface
{
    function countByRole(UserRole $role): int;

    function paginateByRole(
        UserRole $role,
        ?string $term = null,
        ?bool $hasExtracurricular = null,
        int $limit = 10,
    ): LengthAwarePaginator;

    function paginateStudents(
        ?string $term = null,
        ?ProfileGrade $grade = null,
        ?ProfileMajor $major = null,
        int $limit = 10,
    ): LengthAwarePaginator;

    function getAcceptedMembers(int $extracurricularId): Collection;

    function getMentorsOf(int $extracurricularId): Collection;
}
