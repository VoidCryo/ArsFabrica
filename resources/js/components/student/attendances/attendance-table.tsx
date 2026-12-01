import { format } from 'date-fns';
import { id as idLocale } from 'date-fns/locale';
import { Badge } from '@/components/ui/badge';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import type { Attendance, AttendanceStatus } from '@/types';

const statusLabel: Record<AttendanceStatus, string> = {
    present: 'Hadir',
    alpha: 'Alpha',
    sick: 'Sakit',
    permission: 'Izin',
};

const statusBadgeClass: Record<AttendanceStatus, string> = {
    present: 'bg-green-500/15 text-green-600 border-green-500/30',
    alpha: 'bg-red-500/15 text-red-600 border-red-500/30',
    sick: 'bg-yellow-500/15 text-yellow-600 border-yellow-500/30',
    permission: 'bg-blue-500/15 text-blue-600 border-blue-500/30',
};

type Props = {
    attendances: Attendance[];
};

export function StudentAttendanceTable({ attendances }: Props) {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Jadwal</TableHead>
                    <TableHead>Ekstrakulikuler</TableHead>
                    <TableHead>Tanggal</TableHead>
                    <TableHead>Status</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {attendances.map((attendance) => (
                    <TableRow key={attendance.id}>
                        <TableCell className="font-medium">{attendance.schedule?.title}</TableCell>
                        <TableCell>{attendance.schedule?.extracurricular?.name}</TableCell>
                        <TableCell className="text-muted-foreground">
                            {attendance.schedule?.date
                                ? format(new Date(attendance.schedule.date), 'd MMM yyyy', { locale: idLocale })
                                : '-'}
                        </TableCell>
                        <TableCell>
                            <Badge variant="outline" className={statusBadgeClass[attendance.status]}>
                                {statusLabel[attendance.status]}
                            </Badge>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}
