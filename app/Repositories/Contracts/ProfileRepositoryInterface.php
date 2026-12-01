<?php

namespace App\Repositories\Contracts;

use App\Models\Profile;

interface ProfileRepositoryInterface extends BaseRepositoryInterface
{
    function findByUserId(int $userId): ?Profile;

    function updateOrCreateByUserId(int $userId, array $data): Profile;
}
