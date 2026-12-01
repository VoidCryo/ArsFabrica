<?php

namespace App\Services\Admin;

use App\Enum\RegistrationStatus;
use App\Enum\UserRole;
use App\Repositories\Contracts\ExtracurricularRepositoryInterface;
use App\Repositories\Contracts\RegistrationRepositoryInterface;
use App\Repositories\Contracts\UserRepositoryInterface;

class AdminDashboardService
{
    public function __construct(
        protected ExtracurricularRepositoryInterface $extracurriculars,
        protected UserRepositoryInterface $users,
        protected RegistrationRepositoryInterface $registrations,
    ) {}

    public function getDashboardData(): array
    {
        return [
            "total" => [
                "extracurrilar" => $this->extracurriculars->count(),
                "mentor" => $this->users->countByRole(UserRole::Mentor),
                "student" => $this->users->countByRole(UserRole::Student),
            ],
            "registrationStatus" => [
                "pending" => $this->registrations->countByStatus(
                    RegistrationStatus::Pending,
                ),
                "rejected" => $this->registrations->countByStatus(
                    RegistrationStatus::Rejected,
                ),
                "accepted" => $this->registrations->countByStatus(
                    RegistrationStatus::Accepted,
                ),
            ],
            "latestRegistrations" => $this->registrations->latestWithRelations(
                5,
            ),
            "extracurricularStudent" => $this->extracurriculars
                ->getRankedByAcceptedStudents()
                ->map(
                    fn($extracurricular) => [
                        "id" => $extracurricular->id,
                        "name" => $extracurricular->name,
                        "active_students" =>
                            $extracurricular->accepted_students_count,
                    ],
                ),
        ];
    }

    public function emptyDashboardData(): array
    {
        return [
            "total" => ["extracurrilar" => 0, "mentor" => 0, "student" => 0],
            "registrationStatus" => [
                "pending" => 0,
                "rejected" => 0,
                "accepted" => 0,
            ],
            "latestRegistrations" => collect(),
            "extracurricularStudent" => collect(),
        ];
    }
}
