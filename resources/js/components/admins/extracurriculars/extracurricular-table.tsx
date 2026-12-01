import { format } from 'date-fns';
import { id as idLocale } from 'date-fns/locale';
import { ImageIcon } from 'lucide-react';
import { DeleteAction, EditAction } from '@/components/action-button';
import { ConfirmDeleteDialog } from '@/components/admins/confirm-delete-dialog';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { coverUrl, MAX_EXTRACURRICULAR_PHOTOS as MAX_PHOTOS } from '@/lib/extracurricular';
import { destroy } from '@/routes/admin/extracurriculars';
import type { Extracurricular } from '@/types';

export type ExtracurricularRow = Extracurricular & { created_at: string };

type Props = {
    extracurriculars: ExtracurricularRow[];
    onEdit: (extracurricular: ExtracurricularRow) => void;
};

export function ExtracurricularTable({ extracurriculars, onEdit }: Props) {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Nama</TableHead>
                    <TableHead>Deskripsi</TableHead>
                    <TableHead>Jadwal</TableHead>
                    <TableHead>Foto</TableHead>
                    <TableHead>Dibuat</TableHead>
                    <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {extracurriculars.map((item) => {
                    const cover = coverUrl(item);

                    return (
                        <TableRow key={item.id}>
                            <TableCell className="font-medium">{item.name}</TableCell>
                            <TableCell className="max-w-xs truncate text-muted-foreground">{item.description}</TableCell>
                            <TableCell className="text-muted-foreground">{item.schedule_info || '-'}</TableCell>
                            <TableCell className="text-muted-foreground">
                                <div className="flex items-center gap-2">
                                    <div className="flex size-10 items-center justify-center overflow-hidden rounded-md border bg-muted">
                                        {cover ? (
                                            <img src={cover} alt={item.name} className="h-full w-full object-cover" />
                                        ) : (
                                            <ImageIcon className="size-4" />
                                        )}
                                    </div>
                                    <span>
                                        {item.media?.length ?? 0}/{MAX_PHOTOS}
                                    </span>
                                </div>
                            </TableCell>
                            <TableCell className="text-muted-foreground">
                                {format(new Date(item.created_at), 'd MMM yyyy', { locale: idLocale })}
                            </TableCell>
                            <TableCell className="text-right">
                                <div className="flex justify-end gap-2">
                                    <EditAction item={item} onEdit={onEdit} />
                                    <ConfirmDeleteDialog
                                        trigger={<DeleteAction />}
                                        title={`Hapus ${item.name}?`}
                                        description="Ekstrakulikuler yang dihapus tidak dapat dikembalikan."
                                        url={destroy(item.id).url}
                                    />
                                </div>
                            </TableCell>
                        </TableRow>
                    );
                })}
            </TableBody>
        </Table>
    );
}
