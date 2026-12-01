import { format } from 'date-fns';
import { id as idLocale } from 'date-fns/locale';
import { DeleteAction, DetailAction, EditAction } from '@/components/action-button';
import { ConfirmDeleteDialog } from '@/components/admins/confirm-delete-dialog';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { destroy } from '@/routes/admin/mentors';
import type { User } from '@/types';

type Props = {
    mentors: User[];
    onDetail: (mentor: User) => void;
    onEdit: (mentor: User) => void;
};

export function MentorTable({ mentors, onDetail, onEdit }: Props) {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Nama</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Terdaftar</TableHead>
                    <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {mentors.map((mentor) => (
                    <TableRow key={mentor.id}>
                        <TableCell className="font-medium">{mentor.profile?.fullname ?? mentor.name}</TableCell>
                        <TableCell>{mentor.email}</TableCell>
                        <TableCell className="text-muted-foreground">
                            {format(new Date(mentor.created_at), 'd MMM yyyy', { locale: idLocale })}
                        </TableCell>
                        <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                                <DetailAction item={mentor} onDetail={onDetail} />
                                <EditAction item={mentor} onEdit={onEdit} />
                                <ConfirmDeleteDialog
                                    trigger={<DeleteAction />}
                                    title={`Hapus ${mentor.name}?`}
                                    description="Pembimbing yang dihapus tidak dapat dikembalikan."
                                    url={destroy(mentor.id).url}
                                />
                            </div>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}
