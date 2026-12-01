<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use App\Concerns\Models\BelongsToMentorExtracurricular;
use App\Concerns\Models\BelongsToMentorUser;
use Illuminate\Database\Eloquent\Model;

/**
 * @property int $id
 * @property int $user_id
 * @property int $extracurricular_id
 * @property \Carbon\CarbonImmutable|null $created_at
 * @property \Carbon\CarbonImmutable|null $updated_at
 * @property-read \App\Models\Extracurricular $extracurriculars
 * @property-read \App\Models\User $users
 * @method static \Database\Factories\ExtracurricularMentorFactory factory($count = null, $state = [])
 * @method static Builder<static>|ExtracurricularMentor newModelQuery()
 * @method static Builder<static>|ExtracurricularMentor newQuery()
 * @method static Builder<static>|ExtracurricularMentor query()
 * @method static Builder<static>|ExtracurricularMentor search(?string $term)
 * @method static Builder<static>|ExtracurricularMentor whereCreatedAt($value)
 * @method static Builder<static>|ExtracurricularMentor whereExtracurricularId($value)
 * @method static Builder<static>|ExtracurricularMentor whereId($value)
 * @method static Builder<static>|ExtracurricularMentor whereUpdatedAt($value)
 * @method static Builder<static>|ExtracurricularMentor whereUserId($value)
 * @mixin \Eloquent
 */

#[Fillable(["user_id", "extracurricular_id"])]
class ExtracurricularMentor extends Model
{
    use BelongsToMentorExtracurricular, BelongsToMentorUser, HasFactory;

    #[Scope]
    public function search(Builder $query, ?string $term): void
    {
        if (!$term) {
            return;
        }

        $query->where(function (Builder $query) use ($term) {
            $query
                ->whereHas("users", function (Builder $query) use ($term) {
                    $query->where("name", "like", "%{$term}%");
                })
                ->orWhereHas("extracurriculars", function (Builder $query) use (
                    $term,
                ) {
                    $query->where("name", "like", "%{$term}%");
                });
        });
    }
}
