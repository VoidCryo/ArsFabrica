<?php

namespace App\Models;

use App\Enum\UserRole;
use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use App\Concerns\Models\HasMentorExtracurriculars;
use App\Concerns\Models\HasProfile;
use App\Concerns\Models\HasRegistrations;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use App\Utils\SaveImage;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $name
 * @property string $email
 * @property \Carbon\CarbonImmutable|null $email_verified_at
 * @property string $password
 * @property UserRole $role
 * @property string|null $remember_token
 * @property \Carbon\CarbonImmutable|null $created_at
 * @property \Carbon\CarbonImmutable|null $updated_at
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\ExtracurricularMentor> $extracurriculars
 * @property-read int|null $extracurriculars_count
 * @property-read \Illuminate\Notifications\DatabaseNotificationCollection<int, \Illuminate\Notifications\DatabaseNotification> $notifications
 * @property-read int|null $notifications_count
 * @property-read \App\Models\Profile|null $profile
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\Registration> $registrations
 * @property-read int|null $registrations_count
 * @method static Builder<static>|User byRole(\App\Enum\UserRole $role)
 * @method static \Database\Factories\UserFactory factory($count = null, $state = [])
 * @method static Builder<static>|User newModelQuery()
 * @method static Builder<static>|User newQuery()
 * @method static Builder<static>|User query()
 * @method static Builder<static>|User search(?string $term)
 * @method static Builder<static>|User whereCreatedAt($value)
 * @method static Builder<static>|User whereEmail($value)
 * @method static Builder<static>|User whereEmailVerifiedAt($value)
 * @method static Builder<static>|User whereId($value)
 * @method static Builder<static>|User whereName($value)
 * @method static Builder<static>|User wherePassword($value)
 * @method static Builder<static>|User whereRememberToken($value)
 * @method static Builder<static>|User whereRole($value)
 * @method static Builder<static>|User whereUpdatedAt($value)
 * @mixin \Eloquent
 */
#[Fillable(["name", "email", "password", "role"])]
#[
    Hidden([
        "password",
        "two_factor_secret",
        "two_factor_recovery_codes",
        "remember_token",
    ]),
]
class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasFactory,
        HasMentorExtracurriculars,
        HasProfile,
        HasRegistrations,
        Notifiable;

    protected static function booted(): void
    {
        static::deleting(function (User $user) {
            $user->registrations()->get()->each->delete();
            $user->extracurriculars()->delete();
            $user->notifications()->delete();

            if ($profile = $user->profile) {
                SaveImage::delete($profile->avatar);
                $profile->delete();
            }
        });
    }

    protected function casts(): array
    {
        return [
            "email_verified_at" => "datetime",
            "password" => "hashed",
            "role" => UserRole::class,
        ];
    }

    #[Scope]
    public function byRole(Builder $query, UserRole $role): void
    {
        $query->where("role", "=", $role);
    }

    #[Scope]
    public function search(Builder $query, ?string $term): void
    {
        if (!$term) {
            return;
        }

        $query->where(function (Builder $query) use ($term) {
            $query
                ->where("name", "like", "%{$term}%")
                ->orWhere("email", "like", "%{$term}%");
        });
    }
}
