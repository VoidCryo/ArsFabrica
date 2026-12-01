<?php

namespace App\Services\ExtracurricularMentor;

use App\Data\ExtracurricularMentorData;
use App\Models\ExtracurricularMentor;
use App\Models\User;
use App\Repositories\Contracts\ExtracurricularMentorRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class ExtracurricularMentorService
{
    public function __construct(
        protected ExtracurricularMentorRepositoryInterface $extracurricularMentors,
    ) {}

    public function paginate(?string $term = null): LengthAwarePaginator
    {
        return $this->extracurricularMentors->paginateWithRelations($term);
    }

    public function assign(ExtracurricularMentorData $data): bool
    {
        return (bool) $this->extracurricularMentors->create($data->toArray());
    }

    public function unassign(ExtracurricularMentor $extracurricularMentor): bool
    {
        return $this->extracurricularMentors->delete(
            $extracurricularMentor->id,
        );
    }

    public function extracurricularIdOrFail(User $mentor): int
    {
        $extracurricularId = $this->extracurricularMentors->findExtracurricularIdByUser(
            $mentor->id,
        );

        if (!$extracurricularId) {
            abort(403, __("You are not assigned to any extracurricular yet."));
        }

        return $extracurricularId;
    }
}
