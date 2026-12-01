import { router } from '@inertiajs/react';
import { ArrowDownAZ, Clock3, Flame } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { TableSearch } from '@/components/admins/table-search';
import { cn } from '@/lib/utils';

export type ExtracurricularSort = 'latest' | 'popular' | 'name';

const sorts: { value: ExtracurricularSort; label: string; icon: LucideIcon }[] = [
    { value: 'latest', label: 'Terbaru', icon: Clock3 },
    { value: 'popular', label: 'Terpopuler', icon: Flame },
    { value: 'name', label: 'Nama A-Z', icon: ArrowDownAZ },
];

type Props = {
    url: string;
    search?: string | null;
    sort?: string | null;
};

export function ExtracurricularToolbar({ url, search, sort }: Props) {
    const active: ExtracurricularSort = sorts.some((s) => s.value === sort) ? (sort as ExtracurricularSort) : 'latest';

    function changeSort(next: ExtracurricularSort) {
        if (next === active) return;

        router.get(
            url,
            { search: search || undefined, sort: next === 'latest' ? undefined : next },
            { preserveScroll: true, preserveState: true, replace: true },
        );
    }

    return (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <TableSearch
                url={url}
                defaultValue={search}
                placeholder="Cari ekstrakulikuler..."
                params={{ sort: active === 'latest' ? undefined : active }}
                className="w-full sm:w-80"
            />

            <div className="flex gap-1 rounded-lg bg-muted p-1" role="radiogroup" aria-label="Urutkan">
                {sorts.map(({ value, label, icon: Icon }) => (
                    <button
                        key={value}
                        type="button"
                        role="radio"
                        aria-checked={active === value}
                        onClick={() => changeSort(value)}
                        className={cn(
                            'flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors sm:flex-none',
                            active === value
                                ? 'bg-background text-foreground shadow-sm'
                                : 'text-muted-foreground hover:text-foreground',
                        )}
                    >
                        <Icon className="size-4" />
                        {label}
                    </button>
                ))}
            </div>
        </div>
    );
}
