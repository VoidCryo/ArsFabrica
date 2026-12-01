import { Head } from '@inertiajs/react';
import { CheckCircle2, Clock, SearchX, SportShoe as SportShoeIcon, XCircle } from 'lucide-react';
import { TablePagination } from '@/components/admins/table-pagination';
import { ExtracurricularCard, type PublicExtracurricular } from '@/components/extracurricular-card';
import { ExtracurricularToolbar } from '@/components/extracurricular-toolbar';
import Heading from '@/components/heading';
import { RegisterExtracurricularButton } from '@/components/register-extracurricular-button';
import { Badge } from '@/components/ui/badge';
import { Empty, EmptyDescription, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import { dashboard } from '@/routes';
import { index } from '@/routes/student/extracurriculars';
import type { Paginated } from '@/types';

type RegistrationStatus = 'pending' | 'rejected' | 'accepted';

type ExtracurricularRow = PublicExtracurricular & {
    my_registration: { id: number; status: RegistrationStatus } | null;
};

type Props = {
    extracurriculars: Paginated<ExtracurricularRow>;
    filters: {
        search: string | null;
        sort?: string | null;
    };
};

const statusBadge = {
    pending: {
        label: 'Menunggu persetujuan',
        icon: Clock,
        className: 'bg-yellow-500/15 text-yellow-700 border-yellow-500/30 dark:text-yellow-400',
    },
    accepted: {
        label: 'Diterima',
        icon: CheckCircle2,
        className: 'bg-green-500/15 text-green-700 border-green-500/30 dark:text-green-400',
    },
    rejected: {
        label: 'Ditolak',
        icon: XCircle,
        className: 'bg-red-500/15 text-red-700 border-red-500/30 dark:text-red-400',
    },
} as const;

export default function StudentExtracurricularPage({ extracurriculars, filters }: Props) {
    const searching = Boolean(filters.search);

    return (
        <>
            <Head title="Ekstrakulikuler" />

            <div className="flex flex-1 flex-col gap-6 p-4">
                <Heading
                    title="Pilih Ekstrakulikuler"
                    description="Jelajahi pilihan yang tersedia, lihat detailnya, lalu daftar yang sesuai minatmu"
                />

                <ExtracurricularToolbar url={index().url} search={filters.search} sort={filters.sort} />

                {extracurriculars.data.length === 0 ? (
                    <Empty className="rounded-xl border py-12">
                        <EmptyMedia variant="icon">{searching ? <SearchX /> : <SportShoeIcon />}</EmptyMedia>
                        <EmptyTitle>{searching ? 'Tidak ada hasil' : 'Belum ada ekstrakulikuler'}</EmptyTitle>
                        <EmptyDescription>
                            {searching
                                ? `Tidak ada ekstrakulikuler yang cocok dengan "${filters.search}".`
                                : 'Ekstrakulikuler yang tersedia akan muncul di sini'}
                        </EmptyDescription>
                    </Empty>
                ) : (
                    <>
                        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                            {extracurriculars.data.map((item) => {
                                const status = item.my_registration?.status;
                                const badge = status ? statusBadge[status] : null;

                                return (
                                    <ExtracurricularCard
                                        key={item.id}
                                        item={item}
                                        action={
                                            badge ? (
                                                <Badge variant="outline" className={badge.className}>
                                                    <badge.icon />
                                                    {badge.label}
                                                </Badge>
                                            ) : (
                                                <RegisterExtracurricularButton
                                                    extracurricularId={item.id}
                                                    extracurricularName={item.name}
                                                />
                                            )
                                        }
                                    />
                                );
                            })}
                        </div>

                        <TablePagination paginated={extracurriculars} />
                    </>
                )}
            </div>
        </>
    );
}

StudentExtracurricularPage.layout = {
    breadcrumbs: [
        { title: 'Dashboard Siswa', href: dashboard() },
        { title: 'Ekstrakulikuler', href: index() },
    ],
};
