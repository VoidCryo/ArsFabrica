import { Link } from '@inertiajs/react';
import { ArrowRight, Clock, Users } from 'lucide-react';
import type { ReactNode } from 'react';
import AppLogoIcon from '@/components/layout/app-logo-icon';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useInitials } from '@/hooks/use-initials';
import { coverUrl, extracurricularUrl } from '@/lib/extracurricular';
import { cn } from '@/lib/utils';
import type { Extracurricular } from '@/types';

export type MentorProfile = {
    avatar: string | null;
    fullname: string;
    bio: string | null;
    phone_number: string | number;
};

export type PublicExtracurricular = Extracurricular & {
    accepted_count?: number;
    mentors?: { id: number; users?: { id: number; name: string; profile?: MentorProfile | null } | null }[];
};

type Props = {
    item: PublicExtracurricular;
    /** Aksi di bagian bawah kartu (mis. tombol daftar atau status). */
    action?: ReactNode;
    className?: string;
};

export function ExtracurricularCard({ item, action, className }: Props) {
    const cover = coverUrl(item);
    const getInitials = useInitials();
    const mentorNames = (item.mentors ?? []).flatMap((m) => (m.users?.name ? [m.users.name] : []));

    return (
        <article
            className={cn(
                'group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card transition-all hover:-translate-y-0.5 hover:shadow-lg focus-within:ring-2 focus-within:ring-ring',
                className,
            )}
        >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                {cover ? (
                    <img
                        src={cover}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-secondary via-secondary/60 to-primary/20">
                        <AppLogoIcon className="size-14 opacity-60" />
                    </div>
                )}
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent" />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-background/90 px-2.5 py-1 text-xs font-medium shadow-sm backdrop-blur">
                    <Users className="size-3.5 text-primary" />
                    {item.accepted_count ?? 0} anggota
                </span>
            </div>

            <div className="flex flex-1 flex-col gap-3 p-5">
                <div className="space-y-1.5">
                    <h3 className="text-lg leading-snug font-semibold tracking-tight">
                        <Link
                            href={extracurricularUrl(item.id)}
                            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
                        >
                            {item.name}
                        </Link>
                    </h3>
                    <p className="line-clamp-2 text-sm text-muted-foreground">
                        {item.description || 'Belum ada deskripsi untuk ekstrakulikuler ini.'}
                    </p>
                </div>

                <div className="mt-auto space-y-2 text-sm text-muted-foreground">
                    {item.schedule_info && (
                        <p className="flex items-start gap-2">
                            <Clock className="mt-0.5 size-4 shrink-0" />
                            <span className="line-clamp-1">{item.schedule_info}</span>
                        </p>
                    )}

                    {mentorNames.length > 0 && (
                        <div className="flex items-center gap-2">
                            <div className="flex -space-x-2">
                                {mentorNames.slice(0, 3).map((name) => (
                                    <Avatar key={name} className="size-6 border-2 border-card">
                                        <AvatarFallback className="text-[10px]">{getInitials(name)}</AvatarFallback>
                                    </Avatar>
                                ))}
                            </div>
                            <span className="line-clamp-1">{mentorNames.join(', ')}</span>
                        </div>
                    )}
                </div>
            </div>

            <div className="relative z-10 flex items-center justify-between gap-3 border-t px-5 py-3">
                {action ?? (
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                        Lihat detail
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                )}
            </div>
        </article>
    );
}
