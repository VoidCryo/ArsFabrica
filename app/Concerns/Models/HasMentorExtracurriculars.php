<?php

namespace App\Concerns\Models;

use App\Models\ExtracurricularMentor;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * @mixin Model
 */
trait HasMentorExtracurriculars
{
    public function extracurriculars(): HasMany
    {
        return $this->hasMany(ExtracurricularMentor::class, 'user_id');
    }
}
