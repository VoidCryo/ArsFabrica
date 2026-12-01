<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use App\Concerns\Models\BelongsToExtracurricular;
use Illuminate\Database\Eloquent\Model;

/**
 * @property int $id
 * @property int $extracurricular_id
 * @property string $image
 * @property \Carbon\CarbonImmutable|null $created_at
 * @property \Carbon\CarbonImmutable|null $updated_at
 * @property-read \App\Models\Extracurricular $extracurricular
 * @method static \Database\Factories\ExtracurricularMediaFactory factory($count = null, $state = [])
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ExtracurricularMedia newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ExtracurricularMedia newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ExtracurricularMedia query()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ExtracurricularMedia whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ExtracurricularMedia whereExtracurricularId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ExtracurricularMedia whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ExtracurricularMedia whereImage($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ExtracurricularMedia whereUpdatedAt($value)
 * @mixin \Eloquent
 */

#[Fillable(["extracurricular_id", "image"])]
class ExtracurricularMedia extends Model
{
    use BelongsToExtracurricular, HasFactory;
}
