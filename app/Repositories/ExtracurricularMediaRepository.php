<?php

namespace App\Repositories;

use App\Models\ExtracurricularMedia;
use App\Repositories\Contracts\ExtracurricularMediaRepositoryInterface;

class ExtracurricularMediaRepository extends BaseRepository implements ExtracurricularMediaRepositoryInterface
{
    public function __construct(ExtracurricularMedia $model)
    {
        parent::__construct($model);
    }
}
