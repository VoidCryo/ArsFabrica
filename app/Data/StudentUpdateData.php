<?php

namespace App\Data;

use App\Enum\ProfileGrade;
use App\Enum\ProfileMajor;
use Carbon\CarbonImmutable;
use Illuminate\Http\UploadedFile;
use Spatie\LaravelData\Attributes\WithCast;
use Spatie\LaravelData\Attributes\WithTransformer;
use Spatie\LaravelData\Casts\DateTimeInterfaceCast;
use Spatie\LaravelData\Data;
use Spatie\LaravelData\Transformers\DateTimeInterfaceTransformer;

class StudentUpdateData extends Data
{
    public function __construct(
        public string $name,
        public string $email,
        public string $fullname,
        public ProfileGrade $grade,
        public ProfileMajor $major,
        #[WithCast(DateTimeInterfaceCast::class, format: "Y-m-d")] #[
            WithTransformer(
                DateTimeInterfaceTransformer::class,
                format: "Y-m-d",
            ),
        ]
        public CarbonImmutable $birthday,
        public string $phone_number,
        public ?string $bio = null,
        public ?string $password = null,
        public ?UploadedFile $avatar = null,
    ) {}
}
