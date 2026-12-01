<?php

namespace App\Repositories\Contracts;

use App\Enum\ProfileGrade;
use App\Enum\ProfileMajor;
use App\Enum\RegistrationStatus;
use App\Models\Registration;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

interface RegistrationRepositoryInterface extends BaseRepositoryInterface
{
    function countByStatus(
        RegistrationStatus $status,
        ?array $extracurricularIds = null,
    ): int;

    function latestWithRelations(
        int $limit = 5,
        ?array $extracurricularIds = null,
    ): Collection;

    function paginateByExtracurricular(
        int $extracurricularId,
        RegistrationStatus $status,
        ?string $term = null,
        int $limit = 10,
        ?ProfileGrade $grade = null,
        ?ProfileMajor $major = null,
    ): LengthAwarePaginator;

    function getAcceptedRoster(
        int $extracurricularId,
        int $scheduleId,
    ): Collection;

    function countByStatusForStudent(int $studentId): array;

    function hasActiveRegistration(
        int $studentId,
        int $extracurricularId,
    ): bool;

    function findLatestForStudent(
        int $studentId,
        int $extracurricularId,
    ): ?Registration;

    function getLatestForStudentKeyedByExtracurricular(
        int $studentId,
        array $extracurricularIds,
    ): Collection;
}
