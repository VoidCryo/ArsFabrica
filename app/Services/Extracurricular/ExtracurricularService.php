<?php

namespace App\Services\Extracurricular;

use App\Data\ExtracurricularData;
use App\Data\ExtracurricularInfoData;
use App\Enum\RegistrationStatus;
use App\Enum\UserRole;
use App\Models\Extracurricular;
use App\Models\User;
use App\Repositories\Contracts\ExtracurricularMediaRepositoryInterface;
use App\Repositories\Contracts\ExtracurricularRepositoryInterface;
use App\Repositories\Contracts\RegistrationRepositoryInterface;
use App\Services\ExtracurricularMentor\ExtracurricularMentorService;
use App\Utils\SaveImage;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\DB;

class ExtracurricularService
{
    public function __construct(
        protected ExtracurricularRepositoryInterface $extracurriculars,
        protected ExtracurricularMediaRepositoryInterface $media,
        protected RegistrationRepositoryInterface $registrations,
        protected ExtracurricularMentorService $mentorService,
    ) {}

    public function paginateForAdmin(?string $term = null): LengthAwarePaginator
    {
        return $this->extracurriculars->paginateWithMedia($term);
    }

    public function paginatePublic(
        ?string $term = null,
        ?string $sort = null,
    ): LengthAwarePaginator {
        return $this->extracurriculars->paginateForListing($term, 6, $sort);
    }

    public function paginateForStudent(
        User $student,
        ?string $term = null,
        ?string $sort = null,
    ): LengthAwarePaginator {
        $paginator = $this->extracurriculars->paginateForListing(
            $term,
            9,
            $sort,
        );

        $registrations = $this->registrations->getLatestForStudentKeyedByExtracurricular(
            $student->id,
            $paginator->getCollection()->pluck("id")->all(),
        );

        $paginator->

        $paginator
            ->getCollection()
            ->each(function (Extracurricular $extracurricular) use (
                $registrations,
            ) {
                $extracurricular->my_registration = $registrations->get(
                    $extracurricular->id,
                );
            });

        return $paginator;
    }

    public function latestForHome(int $limit = 6): Collection
    {
        return $this->extracurriculars->latestForHome($limit);
    }

    /**
     * @return array{extracurriculars: int, members: int}
     */
    public function homeStats(): array
    {
        return [
            "extracurriculars" => $this->extracurriculars->count(),
            "members" => $this->registrations->countByStatus(
                RegistrationStatus::Accepted,
            ),
        ];
    }

    public function detail(int $id, ?User $viewer = null): array
    {
        $extracurricular =
            $this->extracurriculars->findDetail($id) ?? abort(404);

        $myRegistration =
            $viewer?->role === UserRole::Student
                ? $this->registrations->findLatestForStudent(
                    $viewer->id,
                    $extracurricular->id,
                )
                : null;

        return [
            "extracurricular" => $extracurricular,
            "myRegistration" => $myRegistration,
        ];
    }

    public function create(ExtracurricularData $data): bool
    {
        return DB::transaction(function () use ($data) {
            $extracurricular = $this->extracurriculars->create([
                "name" => $data->name,
                "description" => $data->description,
                "schedule_info" => $data->schedule_info,
            ]);

            if (!empty($data->photos)) {
                $this->addPhotos($extracurricular, $data->photos);
            }

            return (bool) $extracurricular;
        });
    }

    public function update(
        Extracurricular $extracurricular,
        ExtracurricularData $data,
    ): bool {
        return DB::transaction(function () use ($extracurricular, $data) {
            $updated = $this->extracurriculars->update($extracurricular->id, [
                "name" => $data->name,
                "description" => $data->description,
                "schedule_info" => $data->schedule_info,
            ]);

            if (!empty($data->photos)) {
                $this->addPhotos($extracurricular, $data->photos);
            }

            return $updated;
        });
    }

    public function delete(Extracurricular $extracurricular): bool
    {
        return $this->extracurriculars->delete($extracurricular->id);
    }

    public function findForMentor(User $mentor): Extracurricular
    {
        $id = $this->mentorService->extracurricularIdOrFail($mentor);

        return $this->extracurriculars->findById($id, ["media"]) ?? abort(404);
    }

    public function updateForMentor(
        User $mentor,
        ExtracurricularInfoData $data,
    ): bool {
        $id = $this->mentorService->extracurricularIdOrFail($mentor);

        return DB::transaction(function () use ($id, $data) {
            $updated = $this->extracurriculars->update($id, [
                "description" => $data->description,
                "schedule_info" => $data->schedule_info,
            ]);

            if (!empty($data->photos)) {
                $extracurricular =
                    $this->extracurriculars->findById($id) ?? abort(404);

                $this->addPhotos($extracurricular, $data->photos);
            }

            return $updated;
        });
    }

    protected function addPhotos(
        Extracurricular $extracurricular,
        array $photos,
    ): void {
        foreach ($photos as $photo) {
            $path = SaveImage::upload($photo, "extracurriculars");

            $this->media->create([
                "extracurricular_id" => $extracurricular->id,
                "image" => $path,
            ]);
        }
    }
}
