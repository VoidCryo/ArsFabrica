<?php

namespace App\Models;

use App\Enum\ScheduleDay;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use App\Concerns\Models\BelongsToExtracurricular;
use App\Concerns\Models\HasAttendances;
use Illuminate\Database\Eloquent\Model;

/**
 * @property int $id
 * @property int $extracurricular_id
 * @property string $title
 * @property \Carbon\CarbonImmutable $start_time
 * @property \Carbon\CarbonImmutable $end_time
 * @property ScheduleDay $day
 * @property \Carbon\CarbonImmutable|null $date
 * @property \Carbon\CarbonImmutable|null $created_at
 * @property \Carbon\CarbonImmutable|null $updated_at
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\Attendance> $attendances
 * @property-read int|null $attendances_count
 * @property-read \App\Models\Extracurricular $extracurricular
 * @method static \Database\Factories\ScheduleFactory factory($count = null, $state = [])
 * @method static Builder<static>|Schedule forExtracurricular(\App\Models\Extracurricular $extracurricular)
 * @method static Builder<static>|Schedule newModelQuery()
 * @method static Builder<static>|Schedule newQuery()
 * @method static Builder<static>|Schedule query()
 * @method static Builder<static>|Schedule today()
 * @method static Builder<static>|Schedule upcoming()
 * @method static Builder<static>|Schedule whereCreatedAt($value)
 * @method static Builder<static>|Schedule whereDate($value)
 * @method static Builder<static>|Schedule whereDay($value)
 * @method static Builder<static>|Schedule whereEndTime($value)
 * @method static Builder<static>|Schedule whereExtracurricularId($value)
 * @method static Builder<static>|Schedule whereId($value)
 * @method static Builder<static>|Schedule whereStartTime($value)
 * @method static Builder<static>|Schedule whereTitle($value)
 * @method static Builder<static>|Schedule whereUpdatedAt($value)
 * @mixin \Eloquent
 */

#[
    Fillable([
        "extracurricular_id",
        "title",
        "day",
        "start_time",
        "end_time",
        "date",
    ]),
]
class Schedule extends Model
{
    use BelongsToExtracurricular, HasAttendances, HasFactory;

    protected function casts()
    {
        return [
            "day" => ScheduleDay::class,
            "start_time" => "datetime:H:i:s",
            "end_time" => "datetime:H:i:s",
            "date" => "date",
        ];
    }

    #[Scope]
    public function today(Builder $query): void
    {
        $query->where("date", "=", today());
    }

    #[Scope]
    public function upcoming(Builder $query): void
    {
        $query->where("date", ">=", today());
    }

    #[Scope]
    public function forExtracurricular(
        Builder $query,
        Extracurricular $extracurricular,
    ): void {
        $query->where("extracurricular_id", "=", $extracurricular->getKey());
    }
}
