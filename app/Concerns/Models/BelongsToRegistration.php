<?php

namespace App\Concerns\Models;

use App\Models\Registration;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * @mixin Model
 */
trait BelongsToRegistration
{
    public function registration(): BelongsTo
    {
        return $this->belongsTo(Registration::class);
    }
}
