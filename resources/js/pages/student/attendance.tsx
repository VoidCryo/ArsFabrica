import { Head } from '@inertiajs/react';
import { CalendarCheck } from 'lucide-react';
import { TablePagination } from '@/components/admins/table-pagination';
import Heading from '@/components/heading';
import { StudentAttendanceTable } from '@/components/student/attendances/attendance-table';
import { Card, CardContent } from '@/components/ui/card';
import { Empty, EmptyDescription, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import { dashboard } from '@/routes';
import { index } from '@/routes/student/attendances';
import type { Attendance, Paginated } from '@/types';

type Props = {
    attendances: Paginated<Attendance>;
};

export default function StudentAttendancePage({ attendances }: Props) {
    return (
        <>
            <Head title="Presensi" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <Heading title="Presensi" description="Riwayat kehadiran latihan kamu" />

                <Card>
                    <CardContent>
                        {attendances.data.length === 0 ? (
                            <Empty>
                                <EmptyMedia variant="icon">
                                    <CalendarCheck />
                                </EmptyMedia>
                                <EmptyTitle>Belum ada riwayat presensi</EmptyTitle>
                                <EmptyDescription>Presensi akan muncul setelah pembimbing mencatatnya</EmptyDescription>
                            </Empty>
                        ) : (
                            <>
                                <StudentAttendanceTable attendances={attendances.data} />

                                <TablePagination paginated={attendances} />
                            </>
                        )}
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

StudentAttendancePage.layout = {
    breadcrumbs: [
        { title: 'Dashboard Siswa', href: dashboard() },
        { title: 'Presensi', href: index() },
    ],
};
