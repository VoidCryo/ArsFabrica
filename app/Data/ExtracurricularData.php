<?php

namespace App\Data;

use Illuminate\Http\UploadedFile;
use Spatie\LaravelData\Data;

class ExtracurricularData extends Data
{
    /**
     * @param  UploadedFile[]|null  $photos
     */
    public function __construct(
        public string $name,
        public string $description,
        public ?string $schedule_info = null,
        public ?array $photos = null,
    ) {}
}
