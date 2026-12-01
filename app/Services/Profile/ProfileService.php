<?php

namespace App\Services\Profile;

use App\Data\ProfileData;
use App\Models\Profile;
use App\Models\User;
use App\Repositories\Contracts\ProfileRepositoryInterface;
use App\Utils\SaveImage;

class ProfileService
{
    public function __construct(
        protected ProfileRepositoryInterface $profiles,
    ) {}

    public function create(User $user, ProfileData $data): Profile
    {
        $avatar = $data->avatar
            ? SaveImage::upload(file: $data->avatar, path: "avatars")
            : null;

        return $this->profiles->create([
            "user_id" => $user->id,
            "fullname" => $data->fullname,
            "bio" => $data->bio,
            "avatar" => $avatar,
            "grade" => $data->grade,
            "major" => $data->major,
            "birthday" => $data->birthday,
            "phone_number" => $data->phone_number,
        ]);
    }

    public function update(User $user, ProfileData $data): bool
    {
        $profile = $this->profiles->findByUserId($user->id) ?? abort(404);

        $payload = [
            "fullname" => $data->fullname,
            "bio" => $data->bio,
            "grade" => $data->grade,
            "major" => $data->major,
            "birthday" => $data->birthday,
            "phone_number" => $data->phone_number,
        ];

        if ($data->avatar) {
            $payload["avatar"] = SaveImage::update(
                newFile: $data->avatar,
                oldPath: $profile->avatar,
                path: "avatars",
            );
        }

        return $this->profiles->update($profile->id, $payload);
    }
}
