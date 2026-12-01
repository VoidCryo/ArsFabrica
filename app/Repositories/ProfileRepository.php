<?php

namespace App\Repositories;

use App\Models\Profile;
use App\Repositories\Contracts\ProfileRepositoryInterface;

class ProfileRepository extends BaseRepository implements
    ProfileRepositoryInterface
{
    public function __construct(Profile $model)
    {
        parent::__construct($model);
    }

    public function findByUserId(int $userId): ?Profile
    {
        return $this->model->newQuery()->forUser($userId)->first();
    }

    public function updateOrCreateByUserId(int $userId, array $data): Profile
    {
        return $this->model
            ->newQuery()
            ->updateOrCreate(["user_id" => $userId], $data);
    }
}
