import { Head, router } from '@inertiajs/react';
import { format } from 'date-fns';
import { id as idLocale } from 'date-fns/locale';
import { UserPlus } from 'lucide-react';
import { useState } from 'react';
import type { ReactNode } from 'react';
import RegistrationController from '@/actions/App/Http/Controllers/Mentor/RegistrationController';
import { TablePagination } from '@/components/admins/table-pagination';
import { TableSearch } from '@/components/admins/table-search';
import Heading from '@/components/heading';
import { RegistrationTable } from '@/components/mentor/registrations/registration-table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Empty, EmptyDescription, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import { useInitials } from '@/hooks/use-initials';
import { dashboard } from '@/routes';
import { index } from '@/routes/mentor/registrations';
import storage from '@/routes/storage';
import type { Paginated, Registration } from '@/types';

type Props = {
    registrations: Paginated<Registration>;
    filters: {
        search: string | null;
    };
};

function DetailRow({ label, children }: { label: string; children: ReactNode }) {
    return (
        <div className="grid grid-cols-3 gap-2 text-sm">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="col-span-2 font-medium break-words">{children || '-'}</dd>
        </div>
    );
}

export default function MentorRegistrationPage({ registrations, filters }: Props) {
    const getInitials = useInitials();
    const [selected, setSelected] = useState<Registration | null>(null);
    const student = selected?.student;
    const profile = student?.profile;

    function accept(registration: Registration) {
        router.post(RegistrationController.accept(registration.id).url, {}, { preserveScroll: true });
    }

    function reject(registration: Registration) {
        router.post(RegistrationController.reject(registration.id).url, {}, { preserveScroll: true });
    }

    return (
        <>
            <Head title="Penerimaan Anggota Baru" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <Heading title="Penerimaan Anggota Baru" description="Tinjau siswa yang mendaftar ke ekstrakulikuler kamu" />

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
                        {registrations.data.length === 0 ? (
                            <Empty>
                                <EmptyMedia variant="icon">
                                    <UserPlus />
                                </EmptyMedia>
                                <EmptyTitle>Tidak ada pendaftar baru</EmptyTitle>
                                <EmptyDescription>Pendaftaran yang masuk akan muncul di sini</EmptyDescription>
                            </Empty>
                        ) : (
                            <>
                                <RegistrationTable
                                    registrations={registrations.data}
                                    onDetail={setSelected}
                                    onAccept={accept}
                                    onReject={reject}
                                />

                                <TablePagination paginated={registrations} />
                            </>
                        )}
                    </CardContent>
                </Card>
            </div>

            <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Detail Profil Siswa</DialogTitle>
                        <DialogDescription>Informasi siswa yang mendaftar</DialogDescription>
                    </DialogHeader>

                    {student && (
                        <div className="flex flex-col gap-4">
                            <div className="flex items-center gap-3">
                                <Avatar className="h-16 w-16 overflow-hidden rounded-full">
                                    <AvatarImage src={storage.file({ path: profile?.avatar || '' }).url} alt={student.name} />
                                    <AvatarFallback className="bg-neutral-200 text-black dark:bg-neutral-700 dark:text-white">
                                        {getInitials(profile?.fullname ?? student.name)}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="min-w-0">
                                    <p className="truncate text-lg font-semibold">{profile?.fullname ?? student.name}</p>
                                    <p className="truncate text-sm text-muted-foreground">{student.email}</p>
                                </div>
                            </div>

                            {profile ? (
                                <dl className="flex flex-col gap-3">
                                    <DetailRow label="Kelas">{profile.grade && <Badge variant="secondary">{profile.grade}</Badge>}</DetailRow>
                                    <DetailRow label="Jurusan">{profile.major && <Badge variant="secondary">{profile.major}</Badge>}</DetailRow>
                                    <DetailRow label="Tanggal lahir">
                                        {profile.birthday && format(new Date(profile.birthday), 'd MMMM yyyy', { locale: idLocale })}
                                    </DetailRow>
                                    <DetailRow label="No. HP">{profile.phone_number}</DetailRow>
                                    <DetailRow label="Bio">{profile.bio}</DetailRow>
                                </dl>
                            ) : (
                                <p className="text-sm text-muted-foreground">Siswa ini belum melengkapi profil.</p>
                            )}
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </>
    );
}

MentorRegistrationPage.layout = {
    breadcrumbs: [
        { title: 'Dashboard Pembimbing', href: dashboard() },
        { title: 'Penerimaan Anggota Baru', href: index() },
    ],
};
