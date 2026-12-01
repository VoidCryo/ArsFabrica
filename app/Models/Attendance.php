<?php

namespace App\Models;

use App\Enum\AttendanceStatus;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use App\Concerns\Models\BelongsToRegistration;
use App\Concerns\Models\BelongsToSchedule;
use Illuminate\Database\Eloquent\Model;

/**
 * @property int $id
 * @property int $registration_id
 * @property int $schedule_id
 * @property AttendanceStatus $status
 * @property \Carbon\CarbonImmutable|null $created_at
 * @property \Carbon\CarbonImmutable|null $updated_at
 * @property-read \App\Models\Registration $registration
 * @property-read \App\Models\Schedule $schedule
 * @method static Builder<static>|Attendance byStatus(\App\Enum\AttendanceStatus $status)
 * @method static \Database\Factories\AttendanceFactory factory($count = null, $state = [])
 * @method static Builder<static>|Attendance forSchedule(\App\Models\Schedule $schedule)
 * @method static Builder<static>|Attendance forStudent(\App\Models\Registration $registration)
 * @method static Builder<static>|Attendance newModelQuery()
 * @method static Builder<static>|Attendance newQuery()
 * @method static Builder<static>|Attendance query()
 * @method static Builder<static>|Attendance whereCreatedAt($value)
 * @method static Builder<static>|Attendance whereId($value)
 * @method static Builder<static>|Attendance whereRegistrationId($value)
 * @method static Builder<static>|Attendance whereScheduleId($value)
 * @method static Builder<static>|Attendance whereStatus($value)
 * @method static Builder<static>|Attendance whereUpdatedAt($value)
 * @mixin \Eloquent
 */

#[Fillable(["registration_id", "schedule_id", "status"])]
class Attendance extends Model
{
    use BelongsToRegistration, BelongsToSchedule, HasFactory;

    protected function casts()
    {
        return [
            "status" => AttendanceStatus::class,
        ];
    }

    #[Scope]
    public function byStatus(Builder $query, AttendanceStatus $status)
    {
        $query->where("status", $status);
    }

    #[Scope]
    public function forStudent(Builder $query, Registration $registration): void
    {
        $query->where("registration_id", "=", $registration->getKey());
    }

    #[Scope]
    public function forSchedule(Builder $query, Schedule $schedule): void
    {
        $query->where("schedule_id", "=", $schedule->getKey());
    }
}
