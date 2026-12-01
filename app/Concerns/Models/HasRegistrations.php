<?php

namespace App\Concerns\Models;

use App\Models\Registration;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * @mixin Model
 */
trait HasRegistrations
{
    public function registrations(): HasMany
    {
        return $this->hasMany(Registration::class);
    }
}
