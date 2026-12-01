<?php

namespace App\Concerns\Models;

use App\Models\Attendance;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * @mixin Model
 */
trait HasAttendances
{
    public function attendances(): HasMany
    {
        return $this->hasMany(Attendance::class);
    }
}
