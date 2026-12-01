<?php

namespace App\Data;

use Spatie\LaravelData\Data;

class ExtracurricularMentorData extends Data
{
    public function __construct(
        public int $user_id,
        public int $extracurricular_id,
    ) {}
}
