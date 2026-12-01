<?php

namespace App\Data;

use Illuminate\Http\UploadedFile;
use Spatie\LaravelData\Data;

class ExtracurricularInfoData extends Data
{
    /**
     * @param  UploadedFile[]|null  $photos
     */
    public function __construct(
        public string $description,
        public ?string $schedule_info = null,
        public ?array $photos = null,
    ) {}
}
