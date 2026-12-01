<?php

namespace App\Concerns\Models;

use App\Models\Schedule;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * @mixin Model
 */
trait BelongsToSchedule
{
    public function schedule(): BelongsTo
    {
        return $this->belongsTo(Schedule::class);
    }
}
