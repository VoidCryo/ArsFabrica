import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowLeft, Clock, ImageIcon, Phone, Users } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { useState } from 'react';
import type { MentorProfile, PublicExtracurricular } from '@/components/extracurricular-card';
import { RegisterExtracurricularButton } from '@/components/register-extracurricular-button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useInitials } from '@/hooks/use-initials';
import { extracurricularsUrl, photoUrl, whatsappUrl } from '@/lib/extracurricular';
import { cn } from '@/lib/utils';
import { login } from '@/routes';

type Mentor = { id: number; name: string; profile: MentorProfile | null };

type DetailExtracurricular = PublicExtracurricular;

type Props = {
    extracurricular: DetailExtracurricular;
    myRegistration: { id: number; status: 'pending' | 'rejected' | 'accepted' } | null;
};

const statusBadge = {
    pending: { label: 'Menunggu Persetujuan', className: 'bg-yellow-500/15 text-yellow-600 border-yellow-500/30' },
    accepted: { label: 'Diterima', className: 'bg-green-500/15 text-green-600 border-green-500/30' },
    rejected: { label: 'Ditolak', className: 'bg-red-500/15 text-red-600 border-red-500/30' },
} as const;

export default function ExtracurricularShow({ extracurricular, myRegistration }: Props) {
    const { auth } = usePage().props;
    const [active, setActive] = useState(0);
    const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);
    const getInitials = useInitials();

    const photos = extracurricular.media ?? [];
    const mentors: Mentor[] = (extracurricular.mentors ?? []).flatMap((m) =>
        m.users ? [{ id: m.users.id, name: m.users.name, profile: m.users.profile ?? null }] : [],
    );

    return (
        <>
            <Head title={extracurricular.name} />

            <div className="flex flex-1 flex-col gap-6 p-4">
                <div>
                    <Button asChild variant="ghost" size="sm" className="-ml-2">
                        <Link href={extracurricularsUrl}>
                            <ArrowLeft />
                            Semua ekstrakulikuler
                        </Link>
                    </Button>
                </div>

                <div className="grid gap-8 lg:grid-cols-5">
                    <div className="space-y-3 lg:col-span-3">
                        <div className="aspect-video w-full overflow-hidden rounded-xl border bg-muted">
                            {photos[active] ? (
                                <img src={photoUrl(photos[active].image)} alt={extracurricular.name} className="h-full w-full object-cover" />
                            ) : (
                                <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                                    <ImageIcon className="size-10" />
                                </div>
                            )}
                        </div>

                        {photos.length > 1 && (
                            <div className="grid grid-cols-5 gap-2">
                                {photos.map((photo, index) => (
                                    <button
                                        key={photo.id}
                                        type="button"
                                        onClick={() => setActive(index)}
                                        className={cn(
                                            'aspect-square overflow-hidden rounded-md border-2',
                                            index === active ? 'border-primary' : 'border-transparent opacity-70 hover:opacity-100',
                                        )}
                                    >
                                        <img src={photoUrl(photo.image)} alt="" className="h-full w-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="space-y-6 lg:col-span-2">
                        <div className="space-y-3">
                            <h1 className="text-3xl font-bold tracking-tight">{extracurricular.name}</h1>
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1.5">
                                    <Users className="size-4" />
                                    {extracurricular.accepted_count ?? 0} anggota
                                </span>
                            </div>
                            <p className="whitespace-pre-line text-muted-foreground">
                                {extracurricular.description || 'Tidak ada deskripsi.'}
                            </p>
                        </div>

                        <div>
                            {!auth.user ? (
                                <Button asChild>
                                    <Link href={login()}>Masuk untuk Mendaftar</Link>
                                </Button>
                            ) : auth.user.role === 'student' ? (
                                myRegistration ? (
                                    <Badge variant="outline" className={statusBadge[myRegistration.status].className}>
                                        {statusBadge[myRegistration.status].label}
                                    </Badge>
                                ) : (
                                    <RegisterExtracurricularButton
                                        extracurricularId={extracurricular.id}
                                        extracurricularName={extracurricular.name}
                                        size="lg"
                                    />
                                )
                            ) : null}
                        </div>

                        {extracurricular.schedule_info && (
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-base">Jadwal</CardTitle>
                                </CardHeader>
                                <CardContent className="flex items-start gap-2 text-sm text-muted-foreground">
                                    <Clock className="mt-0.5 size-4 shrink-0" />
                                    <span className="whitespace-pre-line">{extracurricular.schedule_info}</span>
                                </CardContent>
                            </Card>
                        )}

                        {mentors.length > 0 && (
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-base">Pembina</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-1">
                                    {mentors.map((mentor) => {
                                        const displayName = mentor.profile?.fullname ?? mentor.name;

                                        return (
                                            <button
                                                key={mentor.id}
                                                type="button"
                                                onClick={() => setSelectedMentor(mentor)}
                                                className="flex w-full items-center gap-3 rounded-lg p-2 text-left transition-colors hover:bg-muted"
                                            >
                                                <Avatar className="size-10">
                                                    {mentor.profile?.avatar && (
                                                        <AvatarImage src={photoUrl(mentor.profile.avatar)} alt={displayName} />
                                                    )}
                                                    <AvatarFallback>{getInitials(displayName)}</AvatarFallback>
                                                </Avatar>
                                                <span className="text-sm font-medium">{displayName}</span>
                                            </button>
                                        );
                                    })}
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </div>
            </div>

            <Dialog open={selectedMentor !== null} onOpenChange={(next) => !next && setSelectedMentor(null)}>
                <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-sm">
                    {selectedMentor && (
                        <>
                            <DialogHeader className="items-center text-center">
                                <Avatar className="size-20">
                                    {selectedMentor.profile?.avatar && (
                                        <AvatarImage
                                            src={photoUrl(selectedMentor.profile.avatar)}
                                            alt={selectedMentor.profile.fullname}
                                        />
                                    )}
                                    <AvatarFallback className="text-xl">
                                        {getInitials(selectedMentor.profile?.fullname ?? selectedMentor.name)}
                                    </AvatarFallback>
                                </Avatar>
                                <DialogTitle>{selectedMentor.profile?.fullname ?? selectedMentor.name}</DialogTitle>
                                <DialogDescription>Pembina {extracurricular.name}</DialogDescription>
                            </DialogHeader>

                            {selectedMentor.profile?.bio && (
                                <p className="text-center text-sm whitespace-pre-line text-muted-foreground">
                                    {selectedMentor.profile.bio}
                                </p>
                            )}

                            {selectedMentor.profile?.phone_number ? (
                                <div className="flex flex-col items-center gap-3">
                                    <div className="rounded-lg border bg-white p-3">
                                        <QRCodeSVG value={whatsappUrl(selectedMentor.profile.phone_number)} size={160} />
                                    </div>
                                    <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                                        <Phone className="size-4" />
                                        Scan untuk chat WhatsApp
                                    </p>
                                </div>
                            ) : (
                                <p className="text-center text-sm text-muted-foreground">Nomor belum tersedia.</p>
                            )}
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </>
    );
}
