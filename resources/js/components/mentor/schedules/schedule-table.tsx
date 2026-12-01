import { DeleteAction, EditAction } from '@/components/action-button';
import { ConfirmDeleteDialog } from '@/components/admins/confirm-delete-dialog';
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
import { destroy } from '@/routes/mentor/schedules';
import type { Schedule } from '@/types';

type Props = {
    schedules: Schedule[];
    onEdit: (schedule: Schedule) => void;
};

export function ScheduleTable({ schedules, onEdit }: Props) {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Judul</TableHead>
                    <TableHead>Hari</TableHead>
                    <TableHead>Waktu</TableHead>
                    <TableHead>Tanggal</TableHead>
                    <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {schedules.map((schedule) => (
                    <TableRow key={schedule.id}>
                        <TableCell className="font-medium">{schedule.title}</TableCell>
                        <TableCell>
                            <Badge variant="outline">{dayLabel[schedule.day]}</Badge>
                        </TableCell>
                        <TableCell>
                            {schedule.start_time.slice(0, 5)} - {schedule.end_time.slice(0, 5)}
                        </TableCell>
                        <TableCell className="text-muted-foreground">{formatScheduleDate(schedule.date)}</TableCell>
                        <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                                <EditAction item={schedule} onEdit={onEdit} />
                                <ConfirmDeleteDialog
                                    trigger={<DeleteAction />}
                                    title={`Hapus jadwal ${schedule.title}?`}
                                    description="Jadwal yang dihapus tidak dapat dikembalikan."
                                    url={destroy(schedule.id).url}
                                />
                            </div>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}
