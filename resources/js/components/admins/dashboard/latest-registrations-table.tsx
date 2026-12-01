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
import type { Registration } from '@/types/model';
import { format } from 'date-fns';
import { id as idLocale } from 'date-fns/locale';
import { ClipboardList } from 'lucide-react';

const statusBadge: Record<Registration['status'], { label: string; className: string }> = {
    pending: { label: 'Menunggu', className: 'bg-yellow-400/15 text-yellow-600 border-yellow-400/30' },
    rejected: { label: 'Ditolak', className: 'bg-red-400/15 text-red-600 border-red-400/30' },
    accepted: { label: 'Diterima', className: 'bg-primary/15 text-primary border-primary/30' },
};

type Props = {
    registrations: Registration[];
};

export function LatestRegistrationsTable({ registrations }: Props) {
    return (
        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>Pendaftaran Terbaru</CardTitle>
                <CardDescription>5 pendaftaran terakhir yang masuk</CardDescription>
            </CardHeader>
            <CardContent>
                {registrations.length === 0 ? (
                    <Empty>
                        <EmptyMedia variant="icon">
                            <ClipboardList />
                        </EmptyMedia>
                        <EmptyTitle>Belum ada pendaftaran</EmptyTitle>
                        <EmptyDescription>Pendaftaran siswa akan muncul di sini</EmptyDescription>
                    </Empty>
                ) : (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Siswa</TableHead>
                                <TableHead>Ekstrakulikuler</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Tanggal Daftar</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {registrations.map((registration) => (
                                <TableRow key={registration.id}>
                                    <TableCell className="font-medium">
                                        {registration.student?.name ?? '-'}
                                    </TableCell>
                                    <TableCell>
                                        {registration.extracurricular?.name ?? '-'}
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className={statusBadge[registration.status].className}>
                                            {statusBadge[registration.status].label}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right text-muted-foreground">
                                        {format(new Date(registration.created_at), 'd MMM yyyy, HH:mm', { locale: idLocale })}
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
