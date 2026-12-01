<?php

namespace App\Data;

use App\Enum\AttendanceStatus;
use Spatie\LaravelData\Data;

class AttendanceData extends Data
{
    public function __construct(
        public int $registration_id,
        public int $schedule_id,
        public AttendanceStatus $status,
    ) {}
}
