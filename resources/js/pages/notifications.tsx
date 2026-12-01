import { Head, router, usePage } from '@inertiajs/react';
import { format, formatDistanceToNow, isThisWeek, isToday, isYesterday } from 'date-fns';
import { id as idLocale } from 'date-fns/locale';
import {
    ArrowUpRight,
    Bell,
    BellOff,
    CalendarClock,
    CheckCheck,
    CheckCircle2,
    Circle,
    CircleDot,
    Trash2,
    UserPlus,
    XCircle,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { TablePagination } from '@/components/admins/table-pagination';
import { ConfirmDeleteDialog } from '@/components/admins/confirm-delete-dialog';
import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import { Empty, EmptyDescription, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { dashboard } from '@/routes';
import type { AppNotification, Paginated } from '@/types';

type Filter = 'all' | 'unread' | 'read';

type Props = {
    notifications: Paginated<AppNotification>;
    filter: Filter;
    unreadCount: number;
    counts: Record<Filter, number>;
};

const BASE_URL = '/notifications';

const tabs: { value: Filter; label: string }[] = [
    { value: 'all', label: 'Semua' },
    { value: 'unread', label: 'Belum dibaca' },
    { value: 'read', label: 'Sudah dibaca' },
];

type Kind = { icon: LucideIcon; tone: string };

function kindOf(data: AppNotification['data']): Kind {
    if (data.status === 'accepted') {
        return { icon: CheckCircle2, tone: 'bg-green-500/15 text-green-600 dark:text-green-400' };
    }

    if (data.status === 'rejected') {
        return { icon: XCircle, tone: 'bg-red-500/15 text-red-600 dark:text-red-400' };
    }

    if (data.schedule_id) {
        return { icon: CalendarClock, tone: 'bg-blue-500/15 text-blue-600 dark:text-blue-400' };
    }

    if (data.registration_id) {
        return { icon: UserPlus, tone: 'bg-secondary text-secondary-foreground' };
    }

    return { icon: Bell, tone: 'bg-muted text-muted-foreground' };
}

function linkOf(data: AppNotification['data'], role?: string): string | null {
    if (data.schedule_id) {
        return role === 'mentor' ? '/mentor/schedules' : '/student/schedules';
    }

    if (data.status && data.extracurricular_id) {
        return `/extracurriculars/${data.extracurricular_id}`;
    }

    if (data.registration_id) {
        return role === 'mentor' ? '/mentor/registrations' : null;
    }

    return null;
}

function groupLabel(date: Date): string {
    if (isToday(date)) return 'Hari ini';
    if (isYesterday(date)) return 'Kemarin';
    if (isThisWeek(date, { weekStartsOn: 1 })) return 'Minggu ini';

    return 'Lebih lama';
}

function groupNotifications(items: AppNotification[]) {
    const groups: { label: string; items: AppNotification[] }[] = [];

    for (const item of items) {
        const label = groupLabel(new Date(item.created_at));
        const last = groups[groups.length - 1];

        if (last && last.label === label) {
            last.items.push(item);
        } else {
            groups.push({ label, items: [item] });
        }
    }

    return groups;
}

function IconAction({
    label,
    onClick,
    children,
    className,
}: {
    label: string;
    onClick?: () => void;
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className={cn('size-8', className)}
                    aria-label={label}
                    onClick={(event) => {
                        event.stopPropagation();
                        onClick?.();
                    }}
                >
                    {children}
                </Button>
            </TooltipTrigger>
            <TooltipContent>{label}</TooltipContent>
        </Tooltip>
    );
}

export default function NotificationsPage({ notifications, filter, unreadCount, counts }: Props) {
    const { auth } = usePage().props;
    const role = auth.user?.role;

    const post = (url: string) => router.post(url, {}, { preserveScroll: true });

    function changeFilter(next: Filter) {
        if (next === filter) return;

        router.get(BASE_URL, { filter: next === 'all' ? undefined : next }, { preserveScroll: true, replace: true });
    }

    function open(notification: AppNotification) {
        const href = linkOf(notification.data, role);

        if (!notification.read_at) {
            post(`${BASE_URL}/${notification.id}/read`);
        }

        if (href) {
            router.visit(href);
        }
    }

    const groups = groupNotifications(notifications.data);

    const emptyText: Record<Filter, { title: string; description: string }> = {
        all: { title: 'Belum ada notifikasi', description: 'Notifikasi baru akan muncul di sini' },
        unread: { title: 'Semua sudah dibaca', description: 'Tidak ada notifikasi yang belum dibaca' },
        read: { title: 'Belum ada yang dibaca', description: 'Notifikasi yang sudah dibaca akan muncul di sini' },
    };

    return (
        <>
            <Head title="Notifikasi" />

            <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-5 p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                    <Heading
                        title="Notifikasi"
                        description={unreadCount > 0 ? `${unreadCount} notifikasi belum dibaca` : 'Semua notifikasi sudah dibaca'}
                    />

                    <div className="flex flex-wrap items-center gap-2">
                        {unreadCount > 0 && (
                            <Button variant="outline" size="sm" onClick={() => post(`${BASE_URL}/read-all`)}>
                                <CheckCheck />
                                Tandai semua dibaca
                            </Button>
                        )}

                        {counts.read > 0 && (
                            <ConfirmDeleteDialog
                                trigger={
                                    <Button variant="outline" size="sm">
                                        <Trash2 />
                                        Hapus yang dibaca
                                    </Button>
                                }
                                title="Hapus notifikasi yang sudah dibaca?"
                                description={`${counts.read} notifikasi yang sudah dibaca akan dihapus permanen.`}
                                url={`${BASE_URL}?scope=read`}
                            />
                        )}

                        {counts.all > 0 && (
                            <ConfirmDeleteDialog
                                trigger={
                                    <Button variant="outline" size="sm" className="text-destructive hover:text-destructive">
                                        <Trash2 />
                                        Hapus semua
                                    </Button>
                                }
                                title="Hapus semua notifikasi?"
                                description="Seluruh notifikasi akan dihapus permanen dan tidak dapat dikembalikan."
                                url={`${BASE_URL}?scope=all`}
                            />
                        )}
                    </div>
                </div>

                <div className="flex gap-1 overflow-x-auto rounded-lg bg-muted p-1" role="tablist" aria-label="Filter notifikasi">
                    {tabs.map((tab) => (
                        <button
                            key={tab.value}
                            type="button"
                            role="tab"
                            aria-selected={filter === tab.value}
                            onClick={() => changeFilter(tab.value)}
                            className={cn(
                                'flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors',
                                filter === tab.value
                                    ? 'bg-background text-foreground shadow-sm'
                                    : 'text-muted-foreground hover:text-foreground',
                            )}
                        >
                            {tab.label}
                            <span
                                className={cn(
                                    'min-w-5 rounded-full px-1.5 text-xs tabular-nums',
                                    filter === tab.value ? 'bg-secondary text-secondary-foreground' : 'bg-background/60',
                                )}
                            >
                                {counts[tab.value]}
                            </span>
                        </button>
                    ))}
                </div>

                {notifications.data.length === 0 ? (
                    <Empty className="rounded-xl border py-12">
                        <EmptyMedia variant="icon">
                            <BellOff />
                        </EmptyMedia>
                        <EmptyTitle>{emptyText[filter].title}</EmptyTitle>
                        <EmptyDescription>{emptyText[filter].description}</EmptyDescription>
                    </Empty>
                ) : (
                    <div className="space-y-6">
                        {groups.map((group) => (
                            <section key={group.label} className="space-y-2">
                                <h2 className="px-1 text-sm font-medium text-muted-foreground">{group.label}</h2>

                                <ul className="divide-y overflow-hidden rounded-xl border bg-card">
                                    {group.items.map((notification) => {
                                        const { icon: Icon, tone } = kindOf(notification.data);
                                        const href = linkOf(notification.data, role);
                                        const unread = !notification.read_at;
                                        const createdAt = new Date(notification.created_at);

                                        return (
                                            <li
                                                key={notification.id}
                                                className={cn(
                                                    'group relative flex items-start gap-3 p-4 transition-colors hover:bg-muted/50',
                                                    unread && 'bg-secondary/30',
                                                )}
                                            >
                                                {unread && (
                                                    <span className="absolute inset-y-0 left-0 w-1 bg-primary" aria-hidden />
                                                )}

                                                <div className={cn('flex size-10 shrink-0 items-center justify-center rounded-full', tone)}>
                                                    <Icon className="size-5" />
                                                </div>

                                                <button
                                                    type="button"
                                                    onClick={() => open(notification)}
                                                    className="min-w-0 flex-1 space-y-1 text-left focus-visible:outline-none"
                                                >
                                                    <p className={cn('leading-snug', unread ? 'font-semibold' : 'font-medium')}>
                                                        {notification.data.title}
                                                    </p>
                                                    <p className="text-sm text-muted-foreground">{notification.data.message}</p>
                                                    <p
                                                        className="text-xs text-muted-foreground"
                                                        title={format(createdAt, "d MMMM yyyy, HH.mm", { locale: idLocale })}
                                                    >
                                                        {formatDistanceToNow(createdAt, { addSuffix: true, locale: idLocale })}
                                                    </p>
                                                </button>

                                                <div className="flex shrink-0 items-center gap-0.5">
                                                    {href && (
                                                        <IconAction label="Buka" onClick={() => open(notification)}>
                                                            <ArrowUpRight />
                                                        </IconAction>
                                                    )}
                                                    <IconAction
                                                        label={unread ? 'Tandai dibaca' : 'Tandai belum dibaca'}
                                                        onClick={() => post(`${BASE_URL}/${notification.id}/${unread ? 'read' : 'unread'}`)}
                                                    >
                                                        {unread ? <CircleDot className="text-primary" /> : <Circle />}
                                                    </IconAction>
                                                    <IconAction
                                                        label="Hapus"
                                                        className="text-muted-foreground hover:text-destructive"
                                                        onClick={() =>
                                                            router.delete(`${BASE_URL}/${notification.id}`, { preserveScroll: true })
                                                        }
                                                    >
                                                        <Trash2 />
                                                    </IconAction>
                                                </div>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </section>
                        ))}

                        <TablePagination paginated={notifications} />
                    </div>
                )}
            </div>
        </>
    );
}

NotificationsPage.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Notifikasi', href: BASE_URL },
    ],
};
