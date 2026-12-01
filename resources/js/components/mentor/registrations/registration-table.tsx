import { format } from 'date-fns';
import { id as idLocale } from 'date-fns/locale';
import { AcceptAction, DetailAction, RejectAction } from '@/components/action-button';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import type { Registration } from '@/types';

type Props = {
    registrations: Registration[];
    onDetail: (registration: Registration) => void;
    onAccept: (registration: Registration) => void;
    onReject: (registration: Registration) => void;
};

export function RegistrationTable({ registrations, onDetail, onAccept, onReject }: Props) {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Nama</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Mendaftar</TableHead>
                    <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {registrations.map((registration) => (
                    <TableRow key={registration.id}>
                        <TableCell className="font-medium">{registration.student?.name}</TableCell>
                        <TableCell>{registration.student?.email}</TableCell>
                        <TableCell className="text-muted-foreground">
                            {format(new Date(registration.created_at), 'd MMM yyyy', { locale: idLocale })}
                        </TableCell>
                        <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                                <DetailAction item={registration} onDetail={onDetail} />
                                <AcceptAction item={registration} onAccept={onAccept} />
                                <RejectAction item={registration} onReject={onReject} />
                            </div>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}
