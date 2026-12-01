import { Badge } from '@/components/ui/badge';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import type { AttendanceStatus, Registration } from '@/types';

export type RosterRow = Registration & {
    attendance_status: AttendanceStatus | null;
    attendance_id: number | null;
};

const statusOptions: { value: AttendanceStatus; label: string }[] = [
    { value: 'present', label: 'Hadir' },
    { value: 'alpha', label: 'Alpha' },
    { value: 'sick', label: 'Sakit' },
    { value: 'permission', label: 'Izin' },
];

const statusBadgeClass: Record<AttendanceStatus, string> = {
    present: 'bg-primary/15 text-primary border-primary/30',
    alpha: 'bg-red-400/15 text-red-500 border-red-400/30',
    sick: 'bg-yellow-400/15 text-yellow-500 border-yellow-400/30',
    permission: 'bg-accent/15 text-accent border-accent/30',
};

type Props = {
    roster: RosterRow[];
    onMark: (registration: RosterRow, status: AttendanceStatus) => void;
};

export function MentorAttendanceTable({ roster, onMark }: Props) {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Nama</TableHead>
                    <TableHead>Status</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {roster.map((registration) => (
                    <TableRow key={registration.id}>
                        <TableCell className="font-medium">{registration.student?.name}</TableCell>
                        <TableCell>
                            <Select
                                value={registration.attendance_status ?? ''}
                                onValueChange={(value) => onMark(registration, value as AttendanceStatus)}
                            >
                                <SelectTrigger className="w-40">
                                    {registration.attendance_status ? (
                                        <Badge
                                            variant="outline"
                                            className={statusBadgeClass[registration.attendance_status]}
                                        >
                                            {statusOptions.find((o) => o.value === registration.attendance_status)?.label}
                                        </Badge>
                                    ) : (
                                        <SelectValue placeholder="Tandai" />
                                    )}
                                </SelectTrigger>
                                <SelectContent>
                                    {statusOptions.map((option) => (
                                        <SelectItem key={option.value} value={option.value}>
                                            {option.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}
