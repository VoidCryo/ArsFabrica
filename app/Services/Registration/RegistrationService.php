<?php

namespace App\Services\Registration;

use App\Enum\RegistrationStatus;
use App\Models\Extracurricular;
use App\Models\Registration;
use App\Models\User;
use App\Notifications\NewRegistrationSubmitted;
use App\Notifications\RegistrationStatusUpdated;
use App\Repositories\Contracts\RegistrationRepositoryInterface;
use App\Repositories\Contracts\UserRepositoryInterface;
use App\Services\ExtracurricularMentor\ExtracurricularMentorService;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\Notification;
use Throwable;

class RegistrationService
{
    public function __construct(
        protected RegistrationRepositoryInterface $registrations,
        protected UserRepositoryInterface $users,
        protected ExtracurricularMentorService $mentorService,
    ) {}

    public function paginatePendingForMentor(
        User $mentor,
        ?string $term = null,
    ): LengthAwarePaginator {
        $extracurricularId = $this->mentorService->extracurricularIdOrFail(
            $mentor,
        );

        return $this->registrations->paginateByExtracurricular(
            $extracurricularId,
            RegistrationStatus::Pending,
            $term,
        );
    }

    public function ensureOwns(User $mentor, Registration $registration): void
    {
        if (
            $registration->extracurricular_id !==
            $this->mentorService->extracurricularIdOrFail($mentor)
        ) {
            abort(403);
        }
    }

    public function accept(Registration $registration): bool
    {
        return $this->changeStatus($registration, RegistrationStatus::Accepted);
    }

    public function reject(Registration $registration): bool
    {
        return $this->changeStatus($registration, RegistrationStatus::Rejected);
    }

    public function register(
        User $student,
        Extracurricular $extracurricular,
    ): ?Registration {
        if (
            $this->registrations->hasActiveRegistration(
                $student->id,
                $extracurricular->id,
            )
        ) {
            return null;
        }

        $registration = $this->registrations->create([
            "user_id" => $student->id,
            "extracurricular_id" => $extracurricular->id,
            "status" => RegistrationStatus::Pending,
        ]);

        try {
            $mentors = $this->users->getMentorsOf($extracurricular->id);

            Notification::send(
                $mentors,
                new NewRegistrationSubmitted($registration),
            );
        } catch (Throwable $e) {
            report($e);
        }

        return $registration;
    }

    protected function changeStatus(
        Registration $registration,
        RegistrationStatus $status,
    ): bool {
        $updated = $this->registrations->update($registration->id, [
            "status" => $status,
        ]);

        if ($updated) {
            $fresh = $this->registrations->findById($registration->id, [
                "student",
                "extracurricular",
            ]);

            $fresh?->student?->notify(new RegistrationStatusUpdated($fresh));
        }

        return $updated;
    }
}
