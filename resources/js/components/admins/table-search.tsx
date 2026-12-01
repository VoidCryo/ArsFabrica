import { router } from '@inertiajs/react';
import { Search } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Input } from '@/components/ui/input';

type Props = {
    url: string;
    param?: string;
    defaultValue?: string | null;
    placeholder?: string;
    only?: string[];
    /** Parameter tambahan yang dipertahankan saat mencari (mis. sort). */
    params?: Record<string, string | null | undefined>;
    className?: string;
};

export function TableSearch({
    url,
    param = 'search',
    defaultValue = '',
    placeholder = 'Cari...',
    only,
    params,
    className,
}: Props) {
    const [value, setValue] = useState(defaultValue ?? '');
    const isFirstRun = useRef(true);

    useEffect(() => {
        if (isFirstRun.current) {
            isFirstRun.current = false;
            return;
        }

        const timeout = setTimeout(() => {
            router.get(
                url,
                { ...params, [param]: value || undefined },
                {
                    preserveState: true,
                    preserveScroll: true,
                    replace: true,
                    only,
                },
            );
        }, 400);

        return () => clearTimeout(timeout);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [value]);

    return (
        <div className={className}>
            <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    placeholder={placeholder}
                    className="pl-8"
                />
            </div>
        </div>
    );
}
