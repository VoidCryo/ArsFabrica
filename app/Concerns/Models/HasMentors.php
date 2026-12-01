<?php

namespace App\Concerns\Models;

use App\Models\ExtracurricularMentor;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * @mixin Model
 */
trait HasMentors
{
    public function mentors(): HasMany
    {
        return $this->hasMany(ExtracurricularMentor::class, 'extracurricular_id');
    }
}
