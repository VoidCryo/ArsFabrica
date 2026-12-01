<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use App\Concerns\Models\HasExtracurricularMedia;
use App\Concerns\Models\HasMentors;
use App\Concerns\Models\HasSchedules;
use App\Concerns\Models\HasStudents;
use Illuminate\Database\Eloquent\Model;

/**
 * @property int $id
 * @property string $name
 * @property string $description
 * @property string|null $schedule_info
 * @property \Carbon\CarbonImmutable|null $created_at
 * @property \Carbon\CarbonImmutable|null $updated_at
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\ExtracurricularMedia> $media
 * @property-read int|null $media_count
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\ExtracurricularMentor> $mentors
 * @property-read int|null $mentors_count
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\Schedule> $schedules
 * @property-read int|null $schedules_count
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\Registration> $students
 * @property-read int|null $students_count
 * @method static \Database\Factories\ExtracurricularFactory factory($count = null, $state = [])
 * @method static Builder<static>|Extracurricular newModelQuery()
 * @method static Builder<static>|Extracurricular newQuery()
 * @method static Builder<static>|Extracurricular query()
 * @method static Builder<static>|Extracurricular search(?string $term)
 * @method static Builder<static>|Extracurricular whereCreatedAt($value)
 * @method static Builder<static>|Extracurricular whereDescription($value)
 * @method static Builder<static>|Extracurricular whereId($value)
 * @method static Builder<static>|Extracurricular whereName($value)
 * @method static Builder<static>|Extracurricular whereUpdatedAt($value)
 * @method static Builder<static>|Extracurricular whereScheduleInfo($value)
 * @mixin \Eloquent
 */

#[Fillable(["name", "description", "schedule_info"])]
class Extracurricular extends Model
{
    use HasFactory,
        HasExtracurricularMedia,
        HasMentors,
        HasSchedules,
        HasStudents;

    #[Scope]
    public function search(Builder $query, ?string $term): void
    {
        if (!$term) {
            return;
        }

        $query->where("name", "like", "%{$term}%");
    }
}
