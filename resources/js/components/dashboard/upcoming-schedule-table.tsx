import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Empty, EmptyDescription, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import type { Schedule } from '@/types/model';
import { format } from 'date-fns';
import { id as idLocale } from 'date-fns/locale';
import { CalendarClock } from 'lucide-react';

type Props = {
    title?: string;
    description?: string;
    schedules: Schedule[];
    className?: string;
};

export function UpcomingScheduleTable({
    title = 'Jadwal Mendatang',
    description = 'Jadwal kegiatan yang akan datang',
    schedules,
    className,
}: Props) {
    return (
        <Card className={className}>
            <CardHeader>
                <CardTitle>{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
            </CardHeader>
            <CardContent>
                {schedules.length === 0 ? (
                    <Empty>
                        <EmptyMedia variant="icon">
                            <CalendarClock />
                        </EmptyMedia>
                        <EmptyTitle>Belum ada jadwal</EmptyTitle>
                        <EmptyDescription>Jadwal kegiatan akan muncul di sini</EmptyDescription>
                    </Empty>
                ) : (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Kegiatan</TableHead>
                                <TableHead>Ekstrakulikuler</TableHead>
                                <TableHead>Tanggal</TableHead>
                                <TableHead className="text-right">Waktu</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {schedules.map((schedule) => (
                                <TableRow key={schedule.id}>
                                    <TableCell className="font-medium">{schedule.title}</TableCell>
                                    <TableCell>{schedule.extracurricular?.name ?? '-'}</TableCell>
                                    <TableCell>
                                        {schedule.date
                                            ? format(new Date(schedule.date), 'd MMM yyyy', { locale: idLocale })
                                            : '-'}
                                    </TableCell>
                                    <TableCell className="text-right text-muted-foreground">
                                        {schedule.start_time} - {schedule.end_time}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                )}
            </CardContent>
        </Card>
    );
}
