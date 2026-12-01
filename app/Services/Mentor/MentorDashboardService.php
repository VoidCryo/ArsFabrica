<?php

namespace App\Services\Mentor;

use App\Enum\RegistrationStatus;
use App\Models\User;
use App\Repositories\Contracts\AttendanceRepositoryInterface;
use App\Repositories\Contracts\ExtracurricularMentorRepositoryInterface;
use App\Repositories\Contracts\RegistrationRepositoryInterface;

class MentorDashboardService
{
    public function __construct(
        protected ExtracurricularMentorRepositoryInterface $extracurricularMentors,
        protected RegistrationRepositoryInterface $registrations,
        protected AttendanceRepositoryInterface $attendances,
    ) {}

    public function getDashboardData(User $mentor): array
    {
        $extracurricularIds = $this->extracurricularMentors->getExtracurricularIdsByUser(
            $mentor->id,
        );

        return [
            "total" => [
                "student" => $this->registrations->countByStatus(
                    RegistrationStatus::Accepted,
                    $extracurricularIds,
                ),
                "pendingRegistration" => $this->registrations->countByStatus(
                    RegistrationStatus::Pending,
                    $extracurricularIds,
                ),
            ],
            "attendanceStatus" => $this->attendances->countByStatusThisWeekForExtracurriculars(
                $extracurricularIds,
            ),
            "attendanceMonthly" => $this->attendanceMonthlyTrend(
                $extracurricularIds,
            ),
            "latestRegistrations" => $this->registrations->latestWithRelations(
                5,
                $extracurricularIds,
            ),
        ];
    }

    public function emptyDashboardData(): array
    {
        return [
            "total" => ["student" => 0, "pendingRegistration" => 0],
            "attendanceStatus" => [
                "present" => 0,
                "alpha" => 0,
                "sick" => 0,
                "permission" => 0,
            ],
            "attendanceMonthly" => [],
            "latestRegistrations" => collect(),
        ];
    }

    protected function attendanceMonthlyTrend(
        array $extracurricularIds,
        int $months = 6,
    ): array {
        $start = now()
            ->startOfMonth()
            ->subMonthsNoOverflow($months - 1);

        $counts = $this->attendances->countPerMonthForExtracurriculars(
            $extracurricularIds,
            $start,
        );

        $result = [];

        for ($i = $months - 1; $i >= 0; $i--) {
            $period = now()->subMonthsNoOverflow($i);

            $result[] = [
                "month" => $period->format("M Y"),
                "total" => $counts[$period->format("Y-m")] ?? 0,
            ];
        }

        return $result;
    }
}
