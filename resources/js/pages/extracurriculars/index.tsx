import { Head } from '@inertiajs/react';
import { SearchX, SportShoe } from 'lucide-react';
import { TablePagination } from '@/components/admins/table-pagination';
import { ExtracurricularCard, type PublicExtracurricular } from '@/components/extracurricular-card';
import { ExtracurricularToolbar } from '@/components/extracurricular-toolbar';
import Heading from '@/components/heading';
import { Empty, EmptyDescription, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import { extracurricularsUrl } from '@/lib/extracurricular';
import type { Paginated } from '@/types';

type Props = {
    extracurriculars: Paginated<PublicExtracurricular>;
    filters: {
        search: string | null;
        sort?: string | null;
    };
};

export default function ExtracurricularIndex({ extracurriculars, filters }: Props) {
    const searching = Boolean(filters.search);

    return (
        <>
            <Head title="Ekstrakulikuler" />

            <div className="flex flex-1 flex-col gap-6 p-4">
                <Heading
                    title="Ekstrakulikuler"
                    description={
                        extracurriculars.total > 0
                            ? `${extracurriculars.total} ekstrakulikuler${searching ? ' ditemukan' : ' tersedia di sekolah'}`
                            : 'Jelajahi ekstrakulikuler yang tersedia di sekolah'
                    }
                />

                <ExtracurricularToolbar url={extracurricularsUrl} search={filters.search} sort={filters.sort} />

                {extracurriculars.data.length === 0 ? (
                    <Empty className="rounded-xl border py-12">
                        <EmptyMedia variant="icon">{searching ? <SearchX /> : <SportShoe />}</EmptyMedia>
                        <EmptyTitle>{searching ? 'Tidak ada hasil' : 'Belum ada ekstrakulikuler'}</EmptyTitle>
                        <EmptyDescription>
                            {searching
                                ? `Tidak ada ekstrakulikuler yang cocok dengan "${filters.search}".`
                                : 'Ekstrakulikuler yang tersedia akan muncul di sini'}
                        </EmptyDescription>
                    </Empty>
                ) : (
                    <>
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {extracurriculars.data.map((item) => (
                                <ExtracurricularCard key={item.id} item={item} />
                            ))}
                        </div>

                        <TablePagination paginated={extracurriculars} />
                    </>
                )}
            </div>
        </>
    );
}
