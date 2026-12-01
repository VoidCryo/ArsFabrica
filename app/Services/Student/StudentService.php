<?php

namespace App\Services\Student;

use App\Data\StudentData;
use App\Data\StudentUpdateData;
use App\Enum\ProfileGrade;
use App\Enum\ProfileMajor;
use App\Enum\UserRole;
use App\Models\User;
use App\Repositories\Contracts\ProfileRepositoryInterface;
use App\Repositories\Contracts\UserRepositoryInterface;
use App\Utils\SaveImage;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\DB;

class StudentService
{
    public function __construct(
        protected UserRepositoryInterface $users,
        protected ProfileRepositoryInterface $profiles,
    ) {}

    public function paginate(
        ?string $term = null,
        ?ProfileGrade $grade = null,
        ?ProfileMajor $major = null,
    ): LengthAwarePaginator {
        return $this->users->paginateStudents($term, $grade, $major);
    }

    public function create(StudentData $data): bool
    {
        return DB::transaction(function () use ($data) {
            $student = $this->users->create([
                "name" => $data->name,
                "email" => $data->email,
                "password" => $data->password,
                "role" => UserRole::Student,
            ]);

            $avatar = $data->avatar
                ? SaveImage::upload(file: $data->avatar, path: "avatars")
                : null;

            $this->profiles->create([
                "user_id" => $student->id,
                "fullname" => $data->fullname,
                "bio" => $data->bio,
                "avatar" => $avatar,
                "grade" => $data->grade,
                "major" => $data->major,
                "birthday" => $data->birthday,
                "phone_number" => $data->phone_number,
            ]);

            return true;
        });
    }

    public function update(User $student, StudentUpdateData $data): bool
    {
        return DB::transaction(function () use ($student, $data) {
            $payload = [
                "name" => $data->name,
                "email" => $data->email,
            ];

            if (!empty($data->password)) {
                $payload["password"] = $data->password;
            }

            $updated = $this->users->update($student->id, $payload);

            $profile = $this->profiles->findByUserId($student->id);

            $profileData = [
                "fullname" => $data->fullname,
                "bio" => $data->bio,
                "grade" => $data->grade,
                "major" => $data->major,
                "birthday" => $data->birthday,
                "phone_number" => $data->phone_number,
            ];

            if ($data->avatar) {
                $profileData["avatar"] = SaveImage::update(
                    newFile: $data->avatar,
                    oldPath: $profile?->avatar,
                    path: "avatars",
                );
            }

            $this->profiles->updateOrCreateByUserId($student->id, $profileData);

            return $updated;
        });
    }

    public function delete(User $student): bool
    {
        return (bool) DB::transaction(
            fn() => $this->users->delete($student->id),
        );
    }
}
