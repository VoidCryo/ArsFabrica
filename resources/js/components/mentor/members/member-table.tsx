import { format } from 'date-fns';
import { id as idLocale } from 'date-fns/locale';
import { DeleteAction, DetailAction } from '@/components/action-button';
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
import { destroy } from '@/routes/mentor/members';
import type { Registration } from '@/types';

type Props = {
    members: Registration[];
    onDetail: (member: Registration) => void;
};

export function MemberTable({ members, onDetail }: Props) {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Nama</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Kelas</TableHead>
                    <TableHead>Bergabung</TableHead>
                    <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {members.map((member) => (
                    <TableRow key={member.id}>
                        <TableCell className="font-medium">{member.student?.name}</TableCell>
                        <TableCell>{member.student?.email}</TableCell>
                        <TableCell>
                            {member.student?.profile?.grade ? (
                                <Badge variant="outline">
                                    {member.student.profile.grade} {member.student.profile.major}
                                </Badge>
                            ) : (
                                <span className="text-muted-foreground">-</span>
                            )}
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                            {format(new Date(member.created_at), 'd MMM yyyy', { locale: idLocale })}
                        </TableCell>
                        <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                                <DetailAction item={member} onDetail={onDetail} />
                                <ConfirmDeleteDialog
                                    trigger={<DeleteAction />}
                                    title={`Keluarkan ${member.student?.name}?`}
                                    description="Siswa ini akan dikeluarkan dari ekstrakulikuler."
                                    url={destroy(member.id).url}
                                />
                            </div>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}
