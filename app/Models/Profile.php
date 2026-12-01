<?php

namespace App\Models;

use App\Concerns\Models\BelongToUser;
use App\Enum\ProfileGrade;
use App\Enum\ProfileMajor;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * @property int $id
 * @property int $user_id
 * @property string|null $avatar
 * @property string $fullname
 * @property string|null $bio
 * @property ProfileGrade|null $grade
 * @property ProfileMajor|null $major
 * @property \Carbon\CarbonImmutable $birthday
 * @property string $phone_number
 * @property \Carbon\CarbonImmutable|null $created_at
 * @property \Carbon\CarbonImmutable|null $updated_at
 * @property-read \App\Models\User $user
 * @method static \Database\Factories\ProfileFactory factory($count = null, $state = [])
 * @method static Builder<static>|Profile forUser(int $id)
 * @method static Builder<static>|Profile newModelQuery()
 * @method static Builder<static>|Profile newQuery()
 * @method static Builder<static>|Profile query()
 * @method static Builder<static>|Profile whereAvatar($value)
 * @method static Builder<static>|Profile whereBio($value)
 * @method static Builder<static>|Profile whereBirthday($value)
 * @method static Builder<static>|Profile whereCreatedAt($value)
 * @method static Builder<static>|Profile whereFullname($value)
 * @method static Builder<static>|Profile whereGrade($value)
 * @method static Builder<static>|Profile whereId($value)
 * @method static Builder<static>|Profile whereMajor($value)
 * @method static Builder<static>|Profile wherePhoneNumber($value)
 * @method static Builder<static>|Profile whereUpdatedAt($value)
 * @method static Builder<static>|Profile whereUserId($value)
 * @mixin \Eloquent
 */

#[
    Fillable([
        "user_id",
        "avatar",
        "fullname",
        "bio",
        "grade",
        "major",
        "birthday",
        "phone_number",
    ]),
]
class Profile extends Model
{
    use BelongToUser, HasFactory;

    protected function casts()
    {
        return [
            "birthday" => "date",
            "grade" => ProfileGrade::class,
            "major" => ProfileMajor::class,
        ];
    }

    public function scopeForUser(Builder $query, int $id): void
    {
        $query->where("user_id", "=", $id);
    }
}
