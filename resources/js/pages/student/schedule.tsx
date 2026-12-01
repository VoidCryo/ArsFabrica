import { Head } from '@inertiajs/react';
import { format } from 'date-fns';
import { id as idLocale } from 'date-fns/locale';
import { CalendarClock } from 'lucide-react';
import { useMemo, useState } from 'react';
import { TablePagination } from '@/components/admins/table-pagination';
import { TableSearch } from '@/components/admins/table-search';
import Heading from '@/components/heading';
import { Badge } from '@/components/ui/badge';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Empty, EmptyDescription, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import { StudentScheduleTable } from '@/components/student/schedules/schedule-table';
import { schedulesOn } from '@/lib/schedule';
import { dashboard } from '@/routes';
import { index } from '@/routes/student/schedules';
import type { Paginated, Schedule } from '@/types';

type Props = {
    schedules: Paginated<Schedule>;
    calendarSchedules: Schedule[];
    filters: {
        search: string | null;
    };
};

export default function StudentSchedulePage({ schedules, calendarSchedules, filters }: Props) {
    const [selected, setSelected] = useState<Date>(new Date());

    const selectedSchedules = useMemo(() => schedulesOn(calendarSchedules, selected), [calendarSchedules, selected]);

    return (
        <>
            <Head title="Jadwal Latihan" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <Heading title="Jadwal Latihan" description="Jadwal latihan ekstrakulikuler yang kamu ikuti" />

                <div className="grid gap-4 lg:grid-cols-[auto_1fr]">
                    <Card>
                        <CardContent className="flex justify-center">
                            <Calendar
                                mode="single"
                                selected={selected}
                                onSelect={(date) => date && setSelected(date)}
                                locale={idLocale}
                                className="[--cell-size:--spacing(10)]"
                                modifiers={{ hasEvent: (date: Date) => schedulesOn(calendarSchedules, date).length > 0 }}
                                modifiersClassNames={{
                                    hasEvent:
                                        'after:pointer-events-none after:absolute after:bottom-1 after:left-1/2 after:size-1.5 after:-translate-x-1/2 after:rounded-full after:bg-primary has-[[data-selected-single=true]]:after:bg-primary-foreground',
                                }}
                            />
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Kegiatan</CardTitle>
                            <CardDescription>{format(selected, 'EEEE, d MMMM yyyy', { locale: idLocale })}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {selectedSchedules.length === 0 ? (
                                <Empty>
                                    <EmptyMedia variant="icon">
                                        <CalendarClock />
                                    </EmptyMedia>
                                    <EmptyTitle>Tidak ada kegiatan</EmptyTitle>
                                    <EmptyDescription>Tidak ada jadwal latihan pada tanggal ini</EmptyDescription>
                                </Empty>
                            ) : (
                                <ul className="space-y-3">
                                    {selectedSchedules.map((schedule) => (
                                        <li key={schedule.id} className="flex items-start justify-between gap-3 rounded-lg border p-3">
                                            <div className="min-w-0">
                                                <p className="font-medium">{schedule.title}</p>
                                                <p className="text-sm text-muted-foreground">{schedule.extracurricular?.name}</p>
                                            </div>
                                            <Badge variant="outline" className="shrink-0">
                                                {schedule.start_time.slice(0, 5)} - {schedule.end_time.slice(0, 5)}
                                            </Badge>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader>
                        <TableSearch
                            url={index().url}
                            defaultValue={filters.search}
                            placeholder="Cari judul jadwal..."
                            className="w-full sm:w-80"
                        />
                    </CardHeader>
                    <CardContent>
                        {schedules.data.length === 0 ? (
                            <Empty>
                                <EmptyMedia variant="icon">
                                    <CalendarClock />
                                </EmptyMedia>
                                <EmptyTitle>Belum ada jadwal</EmptyTitle>
                                <EmptyDescription>
                                    Daftar dan diterima di sebuah ekstrakulikuler untuk melihat jadwal latihannya di sini
                                </EmptyDescription>
                            </Empty>
                        ) : (
                            <>
                                <StudentScheduleTable schedules={schedules.data} />

                                <TablePagination paginated={schedules} />
                            </>
                        )}
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

StudentSchedulePage.layout = {
    breadcrumbs: [
        { title: 'Dashboard Siswa', href: dashboard() },
        { title: 'Jadwal Latihan', href: index() },
    ],
};
