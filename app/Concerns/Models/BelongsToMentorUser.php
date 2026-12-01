<?php

namespace App\Concerns\Models;

use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * @mixin Model
 */
trait BelongsToMentorUser
{
    public function users(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }
}
