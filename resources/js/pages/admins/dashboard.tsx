import { dashboard } from '@/routes/admin';
import type { Registration } from '@/types/model';
import { Head } from '@inertiajs/react';
import { DashboardStats } from '@/components/admins/dashboard/dashboard-stats';
import { ExtracurricularStudentBarChart } from '@/components/admins/dashboard/extracurricular-student-bar-chart';
import { LatestRegistrationsTable } from '@/components/admins/dashboard/latest-registrations-table';
import { RegistrationStatusChart } from '@/components/admins/dashboard/registration-status-chart';

type RegistrationStatusTotal = {
    pending: number;
    rejected: number;
    accepted: number;
};

type LatestRegistration = Registration & {
    student: { id: number; name: string } | null;
    extracurricular: { id: number; name: string } | null;
};

type ExtracurricularStudent = {
    id: number;
    name: string;
    active_students: number;
};

type DashboardProps = {
    total: {
        extracurrilar: number;
        mentor: number;
        student: number;
    };
    registrationStatus: RegistrationStatusTotal;
    latestRegistrations: LatestRegistration[];
    extracurricularStudent: ExtracurricularStudent[];
};

export default function Dashboard({
    total,
    registrationStatus,
    latestRegistrations,
    extracurricularStudent,
}: DashboardProps) {
    const totalRegistration = registrationStatus.pending + registrationStatus.rejected + registrationStatus.accepted;

    return (
        <>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <section>
                    <DashboardStats total={total} totalRegistration={totalRegistration} />
                </section>

                <div className="grid gap-4 lg:grid-cols-3">
                    <RegistrationStatusChart data={registrationStatus} />
                    <ExtracurricularStudentBarChart data={extracurricularStudent} />
                </div>

                <LatestRegistrationsTable registrations={latestRegistrations} />
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard Admin',
            href: dashboard(),
        },
    ],
};
