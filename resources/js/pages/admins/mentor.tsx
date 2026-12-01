import { Form, Head } from '@inertiajs/react';
import { Plus, UserCheck } from 'lucide-react';
import { useState } from 'react';
import MentorController from '@/actions/App/Http/Controllers/Admins/MentorController';
import { MentorDetailDialog } from '@/components/admins/mentors/mentor-detail-dialog';
import { MentorTable } from '@/components/admins/mentors/mentor-table';
import { TablePagination } from '@/components/admins/table-pagination';
import { TableSearch } from '@/components/admins/table-search';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { DatePickerField } from '@/components/date-picker-field';
import PasswordInput from '@/components/password-input';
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
import { dashboard } from '@/routes/admin';
import { index } from '@/routes/admin/mentors';
import type { Paginated, User } from '@/types';

type Props = {
    mentors: Paginated<User>;
    filters: {
        search: string | null;
    };
};

export default function MentorPage({ mentors, filters }: Props) {
    const [createOpen, setCreateOpen] = useState(false);

    const [detailing, setDetailing] = useState<User | null>(null);
    const [editing, setEditing] = useState<User | null>(null);

    return (
        <>
            <Head title="Kelola Pembimbing" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <Heading title="Kelola Pembimbing" description="Kelola akun pembimbing ekstrakulikuler" />

                    <Dialog open={createOpen} onOpenChange={setCreateOpen}>
                        <DialogTrigger asChild>
                            <Button>
                                <Plus />
                                Tambah Pembimbing
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="max-h-[90vh] overflow-y-auto">
                            <DialogHeader>
                                <DialogTitle>Tambah Pembimbing</DialogTitle>
                                <DialogDescription>Buat akun pembimbing baru.</DialogDescription>
                            </DialogHeader>

                            <Form
                                {...MentorController.store.form()}
                                options={{ preserveScroll: true }}
                                encType="multipart/form-data"
                                resetOnSuccess
                                onSuccess={() => setCreateOpen(false)}
                                className="space-y-4"
                            >
                                {({ processing, errors }) => (
                                    <>
                                        <div className="grid gap-2">
                                            <Label htmlFor="create-fullname">Nama Lengkap</Label>
                                            <Input id="create-fullname" name="fullname" placeholder="Nama lengkap pembimbing" />
                                            <InputError message={errors.fullname} />
                                        </div>

                                        <div className="grid gap-2">
                                            <Label htmlFor="create-name">Nama Akun</Label>
                                            <Input id="create-name" name="name" placeholder="Nama untuk login" />
                                            <InputError message={errors.name} />
                                        </div>

                                        <div className="grid gap-2">
                                            <Label htmlFor="create-email">Email</Label>
                                            <Input id="create-email" name="email" type="email" placeholder="Email" />
                                            <InputError message={errors.email} />
                                        </div>

                                        <DatePickerField
                                            id="create-birthday"
                                            name="birthday"
                                            label="Tanggal Lahir"
                                            error={errors.birthday}
                                        />

                                        <div className="grid gap-2">
                                            <Label htmlFor="create-phone">No. Telepon</Label>
                                            <Input id="create-phone" name="phone_number" placeholder="08xxxxxxxxxx" />
                                            <InputError message={errors.phone_number} />
                                        </div>

                                        <div className="grid gap-2">
                                            <Label htmlFor="create-bio">Bio</Label>
                                            <Textarea id="create-bio" name="bio" placeholder="Bio (opsional)" />
                                            <InputError message={errors.bio} />
                                        </div>

                                        <div className="grid gap-2">
                                            <Label htmlFor="create-avatar">Avatar</Label>
                                            <Input id="create-avatar" name="avatar" type="file" accept="image/*" />
                                            <InputError message={errors.avatar} />
                                        </div>

                                        <div className="grid gap-2">
                                            <Label htmlFor="create-password">Password</Label>
                                            <PasswordInput
                                                id="create-password"
                                                name="password"
                                                placeholder="Password"
                                                autoComplete="new-password"
                                            />
                                            <InputError message={errors.password} />
                                        </div>

                                        <div className="grid gap-2">
                                            <Label htmlFor="create-password-confirmation">Konfirmasi Password</Label>
                                            <PasswordInput
                                                id="create-password-confirmation"
                                                name="password_confirmation"
                                                placeholder="Ulangi password"
                                                autoComplete="new-password"
                                            />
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
                            placeholder="Cari nama atau email..."
                            className="w-full sm:w-80"
                        />
                    </CardHeader>
                    <CardContent>
                        {mentors.data.length === 0 ? (
                            <Empty>
                                <EmptyMedia variant="icon">
                                    <UserCheck />
                                </EmptyMedia>
                                <EmptyTitle>Belum ada pembimbing</EmptyTitle>
                                <EmptyDescription>Tambahkan pembimbing baru untuk memulai</EmptyDescription>
                            </Empty>
                        ) : (
                            <>
                                <MentorTable mentors={mentors.data} onDetail={setDetailing} onEdit={setEditing} />

                                <TablePagination paginated={mentors} />
                            </>
                        )}
                    </CardContent>
                </Card>
            </div>

            <MentorDetailDialog mentor={detailing} onClose={() => setDetailing(null)} />

            <Dialog open={editing !== null} onOpenChange={(next) => !next && setEditing(null)}>
                <DialogContent className="max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Edit Pembimbing</DialogTitle>
                        <DialogDescription>Perbarui data {editing?.name}.</DialogDescription>
                    </DialogHeader>

                    {editing && (
                        <Form
                            {...MentorController.update.form(editing.id)}
                            options={{ preserveScroll: true }}
                            encType="multipart/form-data"
                            onSuccess={() => setEditing(null)}
                            className="space-y-4"
                        >
                            {({ processing, errors }) => (
                                <>
                                    <div className="grid gap-2">
                                        <Label htmlFor="edit-fullname">Nama Lengkap</Label>
                                        <Input
                                            id="edit-fullname"
                                            name="fullname"
                                            defaultValue={editing.profile?.fullname ?? ''}
                                        />
                                        <InputError message={errors.fullname} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="edit-name">Nama Akun</Label>
                                        <Input id="edit-name" name="name" defaultValue={editing.name} />
                                        <InputError message={errors.name} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="edit-email">Email</Label>
                                        <Input id="edit-email" name="email" type="email" defaultValue={editing.email} />
                                        <InputError message={errors.email} />
                                    </div>

                                    <DatePickerField
                                        id="edit-birthday"
                                        name="birthday"
                                        label="Tanggal Lahir"
                                        defaultValue={editing.profile?.birthday ? String(editing.profile.birthday) : ''}
                                        error={errors.birthday}
                                    />

                                    <div className="grid gap-2">
                                        <Label htmlFor="edit-phone">No. Telepon</Label>
                                        <Input
                                            id="edit-phone"
                                            name="phone_number"
                                            defaultValue={editing.profile?.phone_number ?? ''}
                                        />
                                        <InputError message={errors.phone_number} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="edit-bio">Bio</Label>
                                        <Textarea id="edit-bio" name="bio" defaultValue={editing.profile?.bio ?? ''} />
                                        <InputError message={errors.bio} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="edit-avatar">Avatar (kosongkan jika tidak diubah)</Label>
                                        <Input id="edit-avatar" name="avatar" type="file" accept="image/*" />
                                        <InputError message={errors.avatar} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="edit-password">Password baru (opsional)</Label>
                                        <PasswordInput
                                            id="edit-password"
                                            name="password"
                                            placeholder="Kosongkan jika tidak diubah"
                                            autoComplete="new-password"
                                        />
                                        <InputError message={errors.password} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="edit-password-confirmation">Konfirmasi Password</Label>
                                        <PasswordInput
                                            id="edit-password-confirmation"
                                            name="password_confirmation"
                                            placeholder="Ulangi password baru"
                                            autoComplete="new-password"
                                        />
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

MentorPage.layout = {
    breadcrumbs: [
        { title: 'Dashboard Admin', href: dashboard() },
        { title: 'Kelola Pembimbing', href: index() },
    ],
};
