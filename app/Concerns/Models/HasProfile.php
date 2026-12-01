<?php

namespace App\Concerns\Models;

use App\Models\Profile;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasOne;

/**
 * @mixin Model
 */
trait HasProfile
{
    public function profile(): HasOne
    {
        return $this->hasOne(Profile::class);
    }
}
