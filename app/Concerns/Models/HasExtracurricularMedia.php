<?php

namespace App\Concerns\Models;

use App\Models\ExtracurricularMedia;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * @mixin Model
 */
trait HasExtracurricularMedia
{
    public function media(): HasMany
    {
        return $this->hasMany(ExtracurricularMedia::class)->orderBy('id');
    }
}
