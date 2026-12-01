import { router } from '@inertiajs/react';
import { Check, ChevronsUpDown, Loader2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Empty, EmptyDescription, EmptyTitle } from '@/components/ui/empty';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';

export type SearchableSelectOption = {
    id: number;
    label: string;
    description?: string;
};

type Props = {
    name: string;
    options: SearchableSelectOption[];
    value: number | null;
    onValueChange: (id: number | null) => void;
    searchUrl: string;
    searchParam: string;
    only: string[];
    placeholder?: string;
    searchPlaceholder?: string;
    emptyText?: string;
    disabled?: boolean;
};

export function SearchableSelect({
    name,
    options,
    value,
    onValueChange,
    searchUrl,
    searchParam,
    only,
    placeholder = 'Pilih...',
    searchPlaceholder = 'Cari...',
    emptyText = 'Tidak ada data.',
    disabled,
}: Props) {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [loading, setLoading] = useState(false);
    const isFirstRun = useRef(true);

    const selected = options.find((option) => option.id === value) ?? null;

    useEffect(() => {
        if (!open) return;

        if (isFirstRun.current) {
            isFirstRun.current = false;
            return;
        }

        setLoading(true);
        const timeout = setTimeout(() => {
            router.visit(searchUrl, {
                data: { [searchParam]: query || undefined },
                only,
                preserveState: true,
                preserveScroll: true,
                replace: true,
                onFinish: () => setLoading(false),
            });
        }, 300);

        return () => clearTimeout(timeout);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [query, open]);

    return (
        <>
            <input type="hidden" name={name} value={value ?? ''} />

            <Popover
                open={open}
                onOpenChange={(next) => {
                    setOpen(next);
                    if (!next) {
                        setQuery('');
                        isFirstRun.current = true;
                    }
                }}
            >
                <PopoverTrigger asChild>
                    <Button
                        type="button"
                        variant="outline"
                        role="combobox"
                        aria-expanded={open}
                        disabled={disabled}
                        className="w-full justify-between font-normal"
                    >
                        <span className={cn('truncate', !selected && 'text-muted-foreground')}>
                            {selected ? selected.label : placeholder}
                        </span>
                        <ChevronsUpDown className="ml-2 size-4 shrink-0 opacity-50" />
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-(--radix-popover-trigger-width) p-0" align="start">
                    <div className="flex items-center gap-2 border-b p-2">
                        <Input
                            autoFocus
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder={searchPlaceholder}
                            className="h-8 border-0 shadow-none focus-visible:ring-0"
                        />
                        {loading && <Loader2 className="mr-1 size-4 shrink-0 animate-spin text-muted-foreground" />}
                    </div>

                    <div className="max-h-64 overflow-y-auto p-1">
                        {options.length === 0 ? (
                            <Empty className="py-6">
                                <EmptyTitle className="text-sm">{emptyText}</EmptyTitle>
                                <EmptyDescription className="text-xs">Coba kata kunci lain</EmptyDescription>
                            </Empty>
                        ) : (
                            options.map((option) => (
                                <button
                                    type="button"
                                    key={option.id}
                                    onClick={() => {
                                        onValueChange(option.id === value ? null : option.id);
                                        setOpen(false);
                                    }}
                                    className={cn(
                                        'flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-left text-sm hover:bg-accent hover:text-accent-foreground',
                                        option.id === value && 'bg-accent/60',
                                    )}
                                >
                                    <Check className={cn('size-4 shrink-0', option.id === value ? 'opacity-100' : 'opacity-0')} />
                                    <span className="flex flex-col">
                                        <span>{option.label}</span>
                                        {option.description && (
                                            <span className="text-xs text-muted-foreground">{option.description}</span>
                                        )}
                                    </span>
                                </button>
                            ))
                        )}
                    </div>
                </PopoverContent>
            </Popover>
        </>
    );
}
