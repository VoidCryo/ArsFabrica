import { Form, Head, router } from '@inertiajs/react';
import { Plus, SportShoe, X } from 'lucide-react';
import { useState } from 'react';
import ExtracurricularController from '@/actions/App/Http/Controllers/Admins/ExtracurricularController';
import ExtracurricularMediaController from '@/actions/App/Http/Controllers/Admins/ExtracurricularMediaController';
import {
    ExtracurricularTable,
    type ExtracurricularRow,
} from '@/components/admins/extracurriculars/extracurricular-table';
import { PhotoPicker } from '@/components/admins/photo-picker';
import { TablePagination } from '@/components/admins/table-pagination';
import { TableSearch } from '@/components/admins/table-search';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Empty, EmptyDescription, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { MAX_EXTRACURRICULAR_PHOTOS as MAX_PHOTOS } from '@/lib/extracurricular';
import { dashboard } from '@/routes/admin';
import { index } from '@/routes/admin/extracurriculars';
import storage from '@/routes/storage';
import type { Paginated } from '@/types';

type Props = {
    extracurrilar: Paginated<ExtracurricularRow>;
    filters: {
        search: string | null;
    };
};

function photoError(errors: Record<string, string>): string | undefined {
    const key = Object.keys(errors).find((k) => k === 'photos' || k.startsWith('photos.'));

    return key ? errors[key] : undefined;
}

export default function ExtracurricularPage({ extracurrilar, filters }: Props) {
    const [createOpen, setCreateOpen] = useState(false);
    const [editing, setEditing] = useState<ExtracurricularRow | null>(null);

    const editingPhotoCount = editing?.media?.length ?? 0;
    const editingSlotsLeft = MAX_PHOTOS - editingPhotoCount;

    return (
        <>
            <Head title="Kelola Ekstrakulikuler" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <Heading title="Kelola Ekstrakulikuler" description="Kelola daftar ekstrakulikuler sekolah" />

                    <Dialog open={createOpen} onOpenChange={setCreateOpen}>
                        <DialogTrigger asChild>
                            <Button>
                                <Plus />
                                Tambah Ekstrakulikuler
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="max-h-[90vh] overflow-y-auto">
                            <DialogHeader>
                                <DialogTitle>Tambah Ekstrakulikuler</DialogTitle>
                                <DialogDescription>Buat data ekstrakulikuler baru.</DialogDescription>
                            </DialogHeader>

                            <Form
                                {...ExtracurricularController.store.form()}
                                options={{ preserveScroll: true }}
                                encType="multipart/form-data"
                                resetOnSuccess
                                onSuccess={() => setCreateOpen(false)}
                                className="space-y-4"
                            >
                                {({ processing, errors }) => (
                                    <>
                                        <div className="grid gap-2">
                                            <Label htmlFor="create-ex-name">Nama</Label>
                                            <Input id="create-ex-name" name="name" placeholder="Nama ekstrakulikuler" />
                                            <InputError message={errors.name} />
                                        </div>

                                        <div className="grid gap-2">
                                            <Label htmlFor="create-ex-description">Deskripsi</Label>
                                            <Textarea id="create-ex-description" name="description" placeholder="Deskripsi singkat" rows={4} />
                                            <InputError message={errors.description} />
                                        </div>

                                        <div className="grid gap-2">
                                            <Label htmlFor="create-ex-schedule">Jadwal</Label>
                                            <Input
                                                id="create-ex-schedule"
                                                name="schedule_info"
                                                placeholder="Contoh: Senin & Rabu, 15.00 - 17.00 WIB"
                                            />
                                            <InputError message={errors.schedule_info} />
                                        </div>

                                        <div className="grid gap-2">
                                            <Label>Foto (maks {MAX_PHOTOS})</Label>
                                            <PhotoPicker max={MAX_PHOTOS} />
                                            <p className="text-xs text-muted-foreground">
                                                Foto pertama dipakai sebagai foto utama di daftar ekstrakulikuler.
                                            </p>
                                            <InputError message={photoError(errors)} />
                                        </div>

                                        <DialogFooter className="gap-2">
                                            <DialogClose asChild>
                                                <Button variant="secondary" type="button">
                                                    Batal
                                                </Button>
                                            </DialogClose>
                                            <Button type="submit" disabled={processing}>
                                                Simpan
                                            </Button>
                                        </DialogFooter>
                                    </>
                                )}
                            </Form>
                        </DialogContent>
                    </Dialog>
                </div>

                <Card>
                    <CardHeader>
                        <TableSearch
                            url={index().url}
                            defaultValue={filters.search}
                            placeholder="Cari nama ekstrakulikuler..."
                            className="w-full sm:w-80"
                        />
                    </CardHeader>
                    <CardContent>
                        {extracurrilar.data.length === 0 ? (
                            <Empty>
                                <EmptyMedia variant="icon">
                                    <SportShoe />
                                </EmptyMedia>
                                <EmptyTitle>Belum ada ekstrakulikuler</EmptyTitle>
                                <EmptyDescription>Tambahkan ekstrakulikuler baru untuk memulai</EmptyDescription>
                            </Empty>
                        ) : (
                            <>
                                <ExtracurricularTable extracurriculars={extracurrilar.data} onEdit={setEditing} />

                                <TablePagination paginated={extracurrilar} />
                            </>
                        )}
                    </CardContent>
                </Card>
            </div>

            <Dialog open={editing !== null} onOpenChange={(next) => !next && setEditing(null)}>
                <DialogContent className="max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Edit Ekstrakulikuler</DialogTitle>
                        <DialogDescription>Perbarui data {editing?.name}.</DialogDescription>
                    </DialogHeader>

                    {editing && (
                        <Form
                            {...ExtracurricularController.update.form(editing.id)}
                            options={{ preserveScroll: true }}
                            encType="multipart/form-data"
                            onSuccess={() => setEditing(null)}
                            className="space-y-4"
                        >
                            {({ processing, errors }) => (
                                <>
                                    <div className="grid gap-2">
                                        <Label htmlFor="edit-ex-name">Nama</Label>
                                        <Input id="edit-ex-name" name="name" defaultValue={editing.name} />
                                        <InputError message={errors.name} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="edit-ex-description">Deskripsi</Label>
                                        <Textarea
                                            id="edit-ex-description"
                                            name="description"
                                            defaultValue={editing.description}
                                            rows={4}
                                        />
                                        <InputError message={errors.description} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="edit-ex-schedule">Jadwal</Label>
                                        <Input
                                            id="edit-ex-schedule"
                                            name="schedule_info"
                                            defaultValue={editing.schedule_info ?? ''}
                                            placeholder="Contoh: Senin & Rabu, 15.00 - 17.00 WIB"
                                        />
                                        <InputError message={errors.schedule_info} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label>Foto ({editingPhotoCount}/{MAX_PHOTOS})</Label>

                                        {editing.media && editing.media.length > 0 && (
                                            <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                                                {editing.media.map((photo, index) => (
                                                    <div key={photo.id} className="group relative aspect-square overflow-hidden rounded-md border">
                                                        {index === 0 && (
                                                            <Badge className="absolute bottom-1 left-1 z-10 px-1.5 py-0 text-[10px]">Utama</Badge>
                                                        )}
                                                        <img
                                                            src={storage.file({ path: photo.image }).url}
                                                            alt="Foto ekstrakulikuler"
                                                            className="h-full w-full object-cover"
                                                        />
                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                router.delete(ExtracurricularMediaController.destroy(photo.id).url, {
                                                                    preserveScroll: true,
                                                                    onSuccess: () => {
                                                                        setEditing((current) =>
                                                                            current
                                                                                ? {
                                                                                      ...current,
                                                                                      media: current.media?.filter((m) => m.id !== photo.id),
                                                                                  }
                                                                                : current,
                                                                        );
                                                                    },
                                                                });
                                                            }}
                                                            className="absolute top-1 right-1 rounded-full bg-black/60 p-1 text-white opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100"
                                                        >
                                                            <X className="size-3" />
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        {editingSlotsLeft > 0 ? (
                                            <PhotoPicker key={editing.id} max={editingSlotsLeft} firstIsCover={editingPhotoCount === 0} />
                                        ) : (
                                            <p className="text-xs text-muted-foreground">
                                                Sudah mencapai batas maksimal {MAX_PHOTOS} foto. Hapus salah satu untuk menambah foto baru.
                                            </p>
                                        )}
                                        <InputError message={photoError(errors)} />
                                    </div>

                                    <DialogFooter className="gap-2">
                                        <DialogClose asChild>
                                            <Button variant="secondary" type="button">
                                                Batal
                                            </Button>
                                        </DialogClose>
                                        <Button type="submit" disabled={processing}>
                                            Simpan Perubahan
                                        </Button>
                                    </DialogFooter>
                                </>
                            )}
                        </Form>
                    )}
                </DialogContent>
            </Dialog>
        </>
    );
}

ExtracurricularPage.layout = {
    breadcrumbs: [
        { title: 'Dashboard Admin', href: dashboard() },
        { title: 'Kelola Ekstrakulikuler', href: index() },
    ],
};
