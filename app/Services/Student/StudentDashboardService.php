<?php

namespace App\Services\Student;

use App\Models\User;
use App\Repositories\Contracts\AttendanceRepositoryInterface;
use App\Repositories\Contracts\RegistrationRepositoryInterface;

class StudentDashboardService
{
    public function __construct(
        protected RegistrationRepositoryInterface $registrations,
        protected AttendanceRepositoryInterface $attendances,
    ) {}

    public function getDashboardData(User $student): array
    {
        return [
            "registrationStatus" => $this->registrations->countByStatusForStudent(
                $student->id,
            ),
            "attendanceStatus" => $this->attendances->countByStatusForStudent(
                $student->id,
            ),
            "attendanceHistory" => $this->attendances->latestForStudent(
                $student->id,
                5,
            ),
        ];
    }

    public function emptyDashboardData(): array
    {
        return [
            "registrationStatus" => [
                "pending" => 0,
                "rejected" => 0,
                "accepted" => 0,
            ],
            "attendanceStatus" => [
                "present" => 0,
                "alpha" => 0,
                "sick" => 0,
                "permission" => 0,
            ],
            "attendanceHistory" => collect(),
        ];
    }
}
