<?php

namespace App\Concerns\Models;

use App\Models\Schedule;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * @mixin Model
 */
trait HasSchedules
{
    public function schedules(): HasMany
    {
        return $this->hasMany(Schedule::class);
    }
}
