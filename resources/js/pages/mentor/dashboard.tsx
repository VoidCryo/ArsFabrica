import { AttendanceMonthlyChart } from '@/components/dashboard/attendance-monthly-chart';
import { AttendanceStatusPieChart } from '@/components/dashboard/attendance-status-pie-chart';
import { LatestRegistrationsTable } from '@/components/admins/dashboard/latest-registrations-table';
import { dashboard } from '@/routes/mentor';
import type { Registration } from '@/types/model';
import { Head } from '@inertiajs/react';
import { DashboardStats } from '@/components/mentor/dashboard/dashboard-stats';

type MonthlyAttendance = {
    month: string;
    total: number;
};

type LatestRegistration = Registration & {
    student: { id: number; name: string } | null;
    extracurricular: { id: number; name: string } | null;
};

type DashboardProps = {
    total: {
        student: number;
        pendingRegistration: number;
    };
    attendanceStatus: {
        present: number;
        alpha: number;
        sick: number;
        permission: number;
    };
    attendanceMonthly: MonthlyAttendance[];
    latestRegistrations: LatestRegistration[];
};

export default function Dashboard({
    total,
    attendanceStatus,
    attendanceMonthly,
    latestRegistrations,
}: DashboardProps) {
    return (
        <>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <section>
                    <DashboardStats total={total} />
                </section>

                <div className="grid gap-4 lg:grid-cols-3">
                    <AttendanceStatusPieChart data={attendanceStatus} className="lg:col-span-1" />
                    <AttendanceMonthlyChart data={attendanceMonthly} className="lg:col-span-2" />
                </div>

                <LatestRegistrationsTable registrations={latestRegistrations} />
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard Pembimbing',
            href: dashboard(),
        },
    ],
};
