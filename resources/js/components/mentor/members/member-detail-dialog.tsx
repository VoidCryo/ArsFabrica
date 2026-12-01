import { format } from 'date-fns';
import { id as idLocale } from 'date-fns/locale';
import type { ReactNode } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { useInitials } from '@/hooks/use-initials';
import storage from '@/routes/storage';
import type { Registration } from '@/types';

type Props = {
    member: Registration | null;
    onClose: () => void;
};

function formatDate(value?: string | Date | null) {
    return value ? format(new Date(value), 'd MMMM yyyy', { locale: idLocale }) : '-';
}

function DetailItem({ label, children }: { label: string; children: ReactNode }) {
    return (
        <div className="grid gap-1">
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="text-sm break-words">{children}</dd>
        </div>
    );
}

export function MemberDetailDialog({ member, onClose }: Props) {
    const getInitials = useInitials();
    const student = member?.student;
    const profile = student?.profile;
    const displayName = profile?.fullname ?? student?.name ?? '';

    return (
        <Dialog open={member !== null} onOpenChange={(next) => !next && onClose()}>
            <DialogContent className="max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Detail Anggota</DialogTitle>
                    <DialogDescription>Informasi lengkap akun dan profil anggota.</DialogDescription>
                </DialogHeader>

                {member && student && (
                    <div className="space-y-6">
                        <div className="flex items-center gap-4">
                            <Avatar className="size-16">
                                {profile?.avatar && (
                                    <AvatarImage src={storage.file({ path: profile.avatar }).url} alt={displayName} />
                                )}
                                <AvatarFallback>{getInitials(displayName)}</AvatarFallback>
                            </Avatar>
                            <div className="min-w-0">
                                <p className="truncate font-semibold">{displayName}</p>
                                <p className="truncate text-sm text-muted-foreground">{student.email}</p>
                            </div>
                        </div>

                        {profile ? (
                            <>
                                <dl className="grid grid-cols-2 gap-4">
                                    <DetailItem label="Nama Akun">{student.name}</DetailItem>
                                    <DetailItem label="Kelas">
                                        {profile.grade ? (
                                            <Badge variant="outline">
                                                {profile.grade} {profile.major}
                                            </Badge>
                                        ) : (
                                            '-'
                                        )}
                                    </DetailItem>
                                    <DetailItem label="Tanggal Lahir">{formatDate(profile.birthday)}</DetailItem>
                                    <DetailItem label="No. Telepon">{profile.phone_number ?? '-'}</DetailItem>
                                    <DetailItem label="Bergabung">{formatDate(member.created_at)}</DetailItem>
                                </dl>

                                <DetailItem label="Bio">{profile.bio || '-'}</DetailItem>
                            </>
                        ) : (
                            <p className="text-sm text-muted-foreground">Siswa ini belum melengkapi profil.</p>
                        )}
                    </div>
                )}

                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="secondary">Tutup</Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
