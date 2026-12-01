<?php

namespace App\Models;

use App\Enum\RegistrationStatus;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use App\Concerns\Models\BelongsToExtracurricular;
use App\Concerns\Models\BelongsToStudent;
use App\Concerns\Models\HasAttendances;
use Illuminate\Database\Eloquent\Model;

/**
 * @property int $id
 * @property int $user_id
 * @property int $extracurricular_id
 * @property RegistrationStatus $status
 * @property \Carbon\CarbonImmutable|null $created_at
 * @property \Carbon\CarbonImmutable|null $updated_at
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\Attendance> $attendances
 * @property-read int|null $attendances_count
 * @property-read \App\Models\Extracurricular $extracurricular
 * @property-read \App\Models\User|null $student
 * @method static Builder<static>|Registration byStatus(\App\Enum\RegistrationStatus $status)
 * @method static \Database\Factories\RegistrationFactory factory($count = null, $state = [])
 * @method static Builder<static>|Registration forStudent(int $id)
 * @method static Builder<static>|Registration newModelQuery()
 * @method static Builder<static>|Registration newQuery()
 * @method static Builder<static>|Registration query()
 * @method static Builder<static>|Registration whereCreatedAt($value)
 * @method static Builder<static>|Registration whereExtracurricularId($value)
 * @method static Builder<static>|Registration whereId($value)
 * @method static Builder<static>|Registration whereStatus($value)
 * @method static Builder<static>|Registration whereUpdatedAt($value)
 * @method static Builder<static>|Registration whereUserId($value)
 * @mixin \Eloquent
 */

#[Fillable(["user_id", "extracurricular_id", "status"])]
class Registration extends Model
{
    use BelongsToExtracurricular, BelongsToStudent, HasAttendances, HasFactory;

    protected static function booted(): void
    {
        static::deleting(function (Registration $registration) {
            $registration->attendances()->delete();
        });
    }

    protected function casts()
    {
        return [
            "status" => RegistrationStatus::class,
        ];
    }

    #[Scope]
    public function byStatus(Builder $query, RegistrationStatus $status): void
    {
        $query->where("status", "=", $status);
    }

    #[Scope]
    public function forStudent(Builder $query, int $id): void
    {
        $query->where("user_id", "=", $id);
    }
}
