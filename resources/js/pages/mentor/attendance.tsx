import { Head, router } from '@inertiajs/react';
import { CalendarCheck } from 'lucide-react';
import AttendanceController from '@/actions/App/Http/Controllers/Mentor/AttendanceController';
import Heading from '@/components/heading';
import { MentorAttendanceTable, type RosterRow } from '@/components/mentor/attendances/attendance-table';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Empty, EmptyDescription, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { dashboard } from '@/routes';
import { dayLabel, formatScheduleDate } from '@/lib/schedule';
import { index } from '@/routes/mentor/attendances';
import type { AttendanceStatus, Schedule } from '@/types';

type Props = {
    schedules: Schedule[];
    roster: RosterRow[];
    filters: {
        schedule: number | null;
    };
};

export default function MentorAttendancePage({ schedules, roster, filters }: Props) {
    function changeSchedule(value: string) {
        router.get(index().url, { schedule: value }, { preserveState: true, preserveScroll: true, replace: true });
    }

    function mark(registration: RosterRow, status: AttendanceStatus) {
        if (!filters.schedule) return;

        router.post(
            AttendanceController.store().url,
            {
                registration_id: registration.id,
                schedule_id: filters.schedule,
                status,
            },
            { preserveScroll: true, preserveState: true },
        );
    }

    return (
        <>
            <Head title="Presensi" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <Heading title="Presensi" description="Catat kehadiran siswa pada jadwal latihan" />

                {schedules.length === 0 ? (
                    <Empty>
                        <EmptyMedia variant="icon">
                            <CalendarCheck />
                        </EmptyMedia>
                        <EmptyTitle>Belum ada jadwal</EmptyTitle>
                        <EmptyDescription>Buat jadwal latihan dulu untuk bisa mencatat presensi</EmptyDescription>
                    </Empty>
                ) : (
                    <Card>
                        <CardHeader className="flex flex-wrap items-center gap-4">
                            <Select value={filters.schedule ? String(filters.schedule) : ''} onValueChange={changeSchedule}>
                                <SelectTrigger className="w-full sm:w-64">
                                    <SelectValue placeholder="Pilih jadwal" />
                                </SelectTrigger>
                                <SelectContent>
                                    {schedules.map((schedule) => (
                                        <SelectItem key={schedule.id} value={String(schedule.id)}>
                                            {schedule.title} ({schedule.date ? formatScheduleDate(schedule.date) : dayLabel[schedule.day]})
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </CardHeader>
                        <CardContent>
                            {roster.length === 0 ? (
                                <Empty>
                                    <EmptyMedia variant="icon">
                                        <CalendarCheck />
                                    </EmptyMedia>
                                    <EmptyTitle>Belum ada anggota</EmptyTitle>
                                    <EmptyDescription>Terima pendaftar dulu supaya ada yang bisa dipresensi</EmptyDescription>
                                </Empty>
                            ) : (
                                <MentorAttendanceTable roster={roster} onMark={mark} />
                            )}
                        </CardContent>
                    </Card>
                )}
            </div>
        </>
    );
}

MentorAttendancePage.layout = {
    breadcrumbs: [
        { title: 'Dashboard Pembimbing', href: dashboard() },
        { title: 'Presensi', href: index() },
    ],
};
