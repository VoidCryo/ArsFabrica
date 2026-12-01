import { format } from 'date-fns';
import { id as idLocale } from 'date-fns/locale';
import type { ReactNode } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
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
import type { User } from '@/types';

type Props = {
    mentor: User | null;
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

export function MentorDetailDialog({ mentor, onClose }: Props) {
    const profile = mentor?.profile;
    const displayName = profile?.fullname ?? mentor?.name ?? '';

    return (
        <Dialog open={mentor !== null} onOpenChange={(next) => !next && onClose()}>
            <DialogContent className="max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Detail Pembimbing</DialogTitle>
                    <DialogDescription>Informasi lengkap akun dan profil pembimbing.</DialogDescription>
                </DialogHeader>

                {mentor && (
                    <div className="space-y-6">
                        <div className="flex items-center gap-4">
                            <Avatar className="size-16">
                                {profile?.avatar && <AvatarImage src={`/storage/${profile.avatar}`} alt={displayName} />}
                                <AvatarFallback>{displayName.charAt(0).toUpperCase()}</AvatarFallback>
                            </Avatar>
                            <div className="min-w-0">
                                <p className="truncate font-semibold">{displayName}</p>
                                <p className="truncate text-sm text-muted-foreground">{mentor.email}</p>
                            </div>
                        </div>

                        <dl className="grid grid-cols-2 gap-4">
                            <DetailItem label="Nama Akun">{mentor.name}</DetailItem>
                            <DetailItem label="Tanggal Lahir">{formatDate(profile?.birthday)}</DetailItem>
                            <DetailItem label="No. Telepon">{profile?.phone_number ?? '-'}</DetailItem>
                            <DetailItem label="Terdaftar">{formatDate(mentor.created_at)}</DetailItem>
                        </dl>

                        <DetailItem label="Bio">{profile?.bio || '-'}</DetailItem>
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
