<?php

namespace App\Services\Mentor;

use App\Data\MentorData;
use App\Data\MentorUpdateData;
use App\Enum\UserRole;
use App\Models\User;
use App\Repositories\Contracts\ProfileRepositoryInterface;
use App\Repositories\Contracts\UserRepositoryInterface;
use App\Utils\SaveImage;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\DB;

class MentorService
{
    public function __construct(
        protected UserRepositoryInterface $users,
        protected ProfileRepositoryInterface $profiles,
    ) {}

    public function paginate(
        ?string $term = null,
        ?bool $hasExtracurricular = null,
    ): LengthAwarePaginator {
        return $this->users->paginateByRole(
            UserRole::Mentor,
            $term,
            $hasExtracurricular,
        );
    }

    public function create(MentorData $data): bool
    {
        return DB::transaction(function () use ($data) {
            $mentor = $this->users->create([
                "name" => $data->name,
                "email" => $data->email,
                "password" => $data->password,
                "role" => UserRole::Mentor,
            ]);

            $avatar = $data->avatar
                ? SaveImage::upload(file: $data->avatar, path: "avatars")
                : null;

            $this->profiles->create([
                "user_id" => $mentor->id,
                "fullname" => $data->fullname,
                "bio" => $data->bio,
                "avatar" => $avatar,
                "birthday" => $data->birthday,
                "phone_number" => $data->phone_number,
            ]);

            return true;
        });
    }

    public function update(User $mentor, MentorUpdateData $data): bool
    {
        return DB::transaction(function () use ($mentor, $data) {
            $payload = [
                "name" => $data->name,
                "email" => $data->email,
            ];

            if (!empty($data->password)) {
                $payload["password"] = $data->password;
            }

            $updated = $this->users->update($mentor->id, $payload);

            $profile = $this->profiles->findByUserId($mentor->id);

            $profileData = [
                "fullname" => $data->fullname,
                "bio" => $data->bio,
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

            $this->profiles->updateOrCreateByUserId($mentor->id, $profileData);

            return $updated;
        });
    }

    public function delete(User $mentor): bool
    {
        return $this->users->delete($mentor->id);
    }
}
