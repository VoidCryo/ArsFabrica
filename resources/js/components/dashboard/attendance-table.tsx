import { Badge } from '@/components/ui/badge';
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
import type { Attendance, AttendanceStatus } from '@/types/model';
import { format } from 'date-fns';
import { id as idLocale } from 'date-fns/locale';
import { ClipboardCheck } from 'lucide-react';

const statusBadge: Record<AttendanceStatus, { label: string; className: string }> = {
    present: { label: 'Hadir', className: 'bg-primary/15 text-primary border-primary/30' },
    alpha: { label: 'Alpha', className: 'bg-red-400/15 text-red-500 border-red-400/30' },
    sick: { label: 'Sakit', className: 'bg-yellow-400/15 text-yellow-500 border-yellow-400/30' },
    permission: { label: 'Izin', className: 'bg-accent/15 text-accent border-accent/30' },
};

type Props = {
    title?: string;
    description?: string;
    attendances: Attendance[];
    showStudent?: boolean;
    className?: string;
};

export function AttendanceTable({
    title = 'Riwayat Kehadiran',
    description = 'Catatan kehadiran terbaru',
    attendances,
    showStudent = false,
    className,
}: Props) {
    return (
        <Card className={className}>
            <CardHeader>
                <CardTitle>{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
            </CardHeader>
            <CardContent>
                {attendances.length === 0 ? (
                    <Empty>
                        <EmptyMedia variant="icon">
                            <ClipboardCheck />
                        </EmptyMedia>
                        <EmptyTitle>Belum ada catatan</EmptyTitle>
                        <EmptyDescription>Catatan kehadiran akan muncul di sini</EmptyDescription>
                    </Empty>
                ) : (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                {showStudent && <TableHead>Siswa</TableHead>}
                                <TableHead>Kegiatan</TableHead>
                                <TableHead>Ekstrakulikuler</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Tanggal</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {attendances.map((attendance) => (
                                <TableRow key={attendance.id}>
                                    {showStudent && (
                                        <TableCell className="font-medium">
                                            {attendance.registration?.student?.name ?? '-'}
                                        </TableCell>
                                    )}
                                    <TableCell>{attendance.schedule?.title ?? '-'}</TableCell>
                                    <TableCell>{attendance.schedule?.extracurricular?.name ?? '-'}</TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className={statusBadge[attendance.status].className}>
                                            {statusBadge[attendance.status].label}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right text-muted-foreground">
                                        {format(new Date(attendance.created_at), 'd MMM yyyy, HH:mm', { locale: idLocale })}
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
