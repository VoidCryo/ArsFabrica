import { Link } from '@inertiajs/react';
import { Fragment } from 'react';
import { cn } from '@/lib/utils';
import type { Paginated } from '@/types';

type Props<T> = {
    paginated: Pick<Paginated<T>, 'links' | 'from' | 'to' | 'total'>;
};

function decodeLabel(label: string) {
    return label
        .replace(/&laquo;/g, '\u00ab')
        .replace(/&raquo;/g, '\u00bb');
}

export function TablePagination<T>({ paginated }: Props<T>) {
    const { links, from, to, total } = paginated;

    if (total === 0 || links.length <= 3) {
        return null;
    }

    return (
        <div className="flex flex-col items-center justify-between gap-4 border-t px-2 py-4 sm:flex-row">
            <p className="text-sm text-muted-foreground">
                Menampilkan {from ?? 0} - {to ?? 0} dari {total} data
            </p>

            <div className="flex flex-wrap items-center gap-1">
                {links.map((link, index) => (
                    <Fragment key={index}>
                        {link.url === null ? (
                            <span
                                className="inline-flex h-8 min-w-8 items-center justify-center rounded-md px-2 text-sm text-muted-foreground opacity-50"
                                dangerouslySetInnerHTML={{ __html: decodeLabel(link.label) }}
                            />
                        ) : (
                            <Link
                                href={link.url}
                                preserveState
                                preserveScroll
                                className={cn(
                                    'inline-flex h-8 min-w-8 items-center justify-center rounded-md px-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground',
                                    link.active && 'bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground',
                                )}
                                dangerouslySetInnerHTML={{ __html: decodeLabel(link.label) }}
                            />
                        )}
                    </Fragment>
                ))}
            </div>
        </div>
    );
}
