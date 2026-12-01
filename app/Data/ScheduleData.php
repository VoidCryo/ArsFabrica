<?php

namespace App\Data;

use App\Enum\ScheduleDay;
use Carbon\CarbonImmutable;
use Spatie\LaravelData\Attributes\WithCast;
use Spatie\LaravelData\Attributes\WithTransformer;
use Spatie\LaravelData\Casts\DateTimeInterfaceCast;
use Spatie\LaravelData\Data;
use Spatie\LaravelData\Transformers\DateTimeInterfaceTransformer;

class ScheduleData extends Data
{
    public function __construct(
        public string $title,
        public ScheduleDay $day,
        #[WithCast(DateTimeInterfaceCast::class, format: "H:i")] #[
            WithTransformer(DateTimeInterfaceTransformer::class, format: "H:i"),
        ]
        public CarbonImmutable $start_time,
        #[WithCast(DateTimeInterfaceCast::class, format: "H:i")] #[
            WithTransformer(DateTimeInterfaceTransformer::class, format: "H:i"),
        ]
        public CarbonImmutable $end_time,
        #[WithCast(DateTimeInterfaceCast::class, format: "Y-m-d")] #[
            WithTransformer(
                DateTimeInterfaceTransformer::class,
                format: "Y-m-d",
            ),
        ]
        public ?CarbonImmutable $date = null,
    ) {}
}
