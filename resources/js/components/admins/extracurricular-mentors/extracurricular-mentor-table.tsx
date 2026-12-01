import { format } from 'date-fns';
import { id as idLocale } from 'date-fns/locale';
import { DeleteAction } from '@/components/action-button';
import { ConfirmDeleteDialog } from '@/components/admins/confirm-delete-dialog';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { destroy } from '@/routes/admin/extracurricular-mentors';
import type { ExtracurricularMentor } from '@/types';

type Props = {
    assignments: ExtracurricularMentor[];
};

export function ExtracurricularMentorTable({ assignments }: Props) {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Pembimbing</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Ekstrakulikuler</TableHead>
                    <TableHead>Ditugaskan</TableHead>
                    <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {assignments.map((assignment) => (
                    <TableRow key={assignment.id}>
                        <TableCell className="font-medium">{assignment.users?.name ?? '-'}</TableCell>
                        <TableCell className="text-muted-foreground">{assignment.users?.email ?? '-'}</TableCell>
                        <TableCell>{assignment.extracurriculars?.name ?? '-'}</TableCell>
                        <TableCell className="text-muted-foreground">
                            {format(new Date(assignment.created_at), 'd MMM yyyy', { locale: idLocale })}
                        </TableCell>
                        <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                                <ConfirmDeleteDialog
                                    trigger={<DeleteAction />}
                                    title={`Hapus penugasan ${assignment.users?.name ?? ''}?`}
                                    description="Pembimbing ini akan dilepas dari ekstrakulikuler tersebut."
                                    url={destroy(assignment.id).url}
                                />
                            </div>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}
