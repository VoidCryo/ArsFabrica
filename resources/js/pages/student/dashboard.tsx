import { AttendanceStatusChart } from '@/components/dashboard/attendance-status-chart';
import { AttendanceTable } from '@/components/dashboard/attendance-table';
import { dashboard } from '@/routes/student';
import type { Attendance } from '@/types/model';
import { Head } from '@inertiajs/react';
import { DashboardStats } from '@/components/student/dashboard/dashboard-stats';

type DashboardProps = {
    registrationStatus: {
        pending: number;
        rejected: number;
        accepted: number;
    };
    attendanceStatus: {
        present: number;
        alpha: number;
        sick: number;
        permission: number;
    };
    attendanceHistory: Attendance[];
};

export default function Dashboard({
    registrationStatus,
    attendanceStatus,
    attendanceHistory,
}: DashboardProps) {
    return (
        <>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <section>
                    <DashboardStats registrationStatus={registrationStatus} />
                </section>

                <div className="grid gap-4 lg:grid-cols-3">
                    <AttendanceStatusChart
                        data={attendanceStatus}
                        title="Kehadiran Saya"
                        description="Ringkasan status kehadiran"
                        className="lg:col-span-1"
                    />
                    <AttendanceTable
                        attendances={attendanceHistory}
                        className="lg:col-span-2"
                        title="Riwayat Kehadiran"
                        description="5 catatan kehadiran terbaru"
                    />
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard Siswa',
            href: dashboard(),
        },
    ],
};
