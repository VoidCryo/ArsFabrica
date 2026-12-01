import { Badge } from '@/components/ui/badge';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { dayLabel, formatScheduleDate } from '@/lib/schedule';
import type { Schedule } from '@/types';

type Props = {
    schedules: Schedule[];
};

export function StudentScheduleTable({ schedules }: Props) {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Judul</TableHead>
                    <TableHead>Ekstrakulikuler</TableHead>
                    <TableHead>Hari</TableHead>
                    <TableHead>Waktu</TableHead>
                    <TableHead>Tanggal</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {schedules.map((schedule) => (
                    <TableRow key={schedule.id}>
                        <TableCell className="font-medium">{schedule.title}</TableCell>
                        <TableCell>{schedule.extracurricular?.name}</TableCell>
                        <TableCell>
                            <Badge variant="outline">{dayLabel[schedule.day]}</Badge>
                        </TableCell>
                        <TableCell>
                            {schedule.start_time.slice(0, 5)} - {schedule.end_time.slice(0, 5)}
                        </TableCell>
                        <TableCell className="text-muted-foreground">{formatScheduleDate(schedule.date)}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}
