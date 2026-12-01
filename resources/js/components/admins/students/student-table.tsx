import { format } from "date-fns";
import { id as idLocale } from "date-fns/locale";
import { ConfirmDeleteDialog } from "@/components/admins/confirm-delete-dialog";
import { Badge } from "@/components/ui/badge";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { destroy } from "@/routes/admin/students";
import type { User } from "@/types";
import { DeleteAction, DetailAction, EditAction } from "@/components/action-button";

type Props = {
    students: User[];
    onDetail: (student: User) => void;
    onEdit: (student: User) => void;
};

export function StudentTable({ students, onDetail, onEdit }: Props) {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Nama</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Kelas</TableHead>
                    <TableHead>Terdaftar</TableHead>
                    <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {students.map((student) => (
                    <TableRow key={student.id}>
                        <TableCell className="font-medium">
                            {student.profile?.fullname ?? student.name}
                        </TableCell>
                        <TableCell>{student.email}</TableCell>
                        <TableCell>
                            {student.profile?.grade ? (
                                <Badge variant="outline">
                                    {student.profile.grade}{" "}
                                    {student.profile.major}
                                </Badge>
                            ) : (
                                <span className="text-muted-foreground">-</span>
                            )}
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                            {format(
                                new Date(student.created_at),
                                "d MMM yyyy",
                                { locale: idLocale },
                            )}
                        </TableCell>
                        <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                                <DetailAction item={student} onDetail={onDetail} />
                                <EditAction item={student} onEdit={onEdit} />
                                <ConfirmDeleteDialog
                                    trigger={<DeleteAction />}
                                    title={`Hapus ${student.name}?`}
                                    description="Siswa yang dihapus tidak dapat dikembalikan."
                                    url={destroy(student.id).url}
                                />
                            </div>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}
