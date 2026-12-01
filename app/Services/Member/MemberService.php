<?php

namespace App\Services\Member;

use App\Enum\ProfileGrade;
use App\Enum\ProfileMajor;
use App\Enum\RegistrationStatus;
use App\Models\Registration;
use App\Models\User;
use App\Repositories\Contracts\RegistrationRepositoryInterface;
use App\Services\ExtracurricularMentor\ExtracurricularMentorService;
use App\Services\Registration\RegistrationService;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\DB;

class MemberService
{
    public function __construct(
        protected RegistrationRepositoryInterface $registrations,
        protected ExtracurricularMentorService $mentorService,
        protected RegistrationService $registrationService,
    ) {}

    public function paginateForMentor(
        User $mentor,
        ?string $term = null,
        ?ProfileGrade $grade = null,
        ?ProfileMajor $major = null,
    ): LengthAwarePaginator {
        $extracurricularId = $this->mentorService->extracurricularIdOrFail(
            $mentor,
        );

        return $this->registrations->paginateByExtracurricular(
            $extracurricularId,
            RegistrationStatus::Accepted,
            $term,
            10,
            $grade,
            $major,
        );
    }

    public function ensureOwns(User $mentor, Registration $registration): void
    {
        $this->registrationService->ensureOwns($mentor, $registration);
    }

    public function remove(Registration $registration): bool
    {
        return (bool) DB::transaction(
            fn() => $this->registrations->delete($registration->id),
        );
    }
}
