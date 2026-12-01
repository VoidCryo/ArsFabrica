import { format, isValid, parse } from 'date-fns';
import { id as idLocale } from 'date-fns/locale';
import { CalendarIcon, X } from 'lucide-react';
import { useState } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';

type Props = {
    id: string;
    name: string;
    label?: string;
    /** Nilai awal dalam format yyyy-MM-dd (atau ISO, hanya 10 karakter pertama yang dipakai). */
    defaultValue?: string | null;
    placeholder?: string;
    error?: string;
    /** Tampilkan tombol hapus untuk field opsional. */
    clearable?: boolean;
    /** Rentang tahun pada dropdown kalender. */
    startYear?: number;
    endYear?: number;
    className?: string;
};

const toDate = (value?: string | null): Date | undefined => {
    if (!value) {
        return undefined;
    }

    const parsed = parse(String(value).slice(0, 10), 'yyyy-MM-dd', new Date());

    return isValid(parsed) ? parsed : undefined;
};

/**
 * Pemilih tanggal berbasis Calendar. Nilai dikirim lewat input hidden
 * dengan format yyyy-MM-dd agar cocok dengan validasi Laravel.
 */
export function DatePickerField({
    id,
    name,
    label,
    defaultValue,
    placeholder = 'Pilih tanggal',
    error,
    clearable = false,
    startYear = 1950,
    endYear = new Date().getFullYear(),
    className,
}: Props) {
    const [open, setOpen] = useState(false);
    const [date, setDate] = useState<Date | undefined>(() => toDate(defaultValue));
    const [prevDefault, setPrevDefault] = useState(defaultValue);

    // Sinkronkan jika nilai awal berubah (mis. dialog edit membuka data lain).
    if (prevDefault !== defaultValue) {
        setPrevDefault(defaultValue);
        setDate(toDate(defaultValue));
    }

    return (
        <div className={cn('grid gap-2', className)}>
            {label && <Label htmlFor={id}>{label}</Label>}
            <input type="hidden" name={name} value={date ? format(date, 'yyyy-MM-dd') : ''} />

            <div className="flex items-center gap-1">
                <Popover open={open} onOpenChange={setOpen}>
                    <PopoverTrigger asChild>
                        <Button
                            id={id}
                            type="button"
                            variant="outline"
                            className={cn(
                                'h-9 flex-1 justify-start px-3 font-normal',
                                !date && 'text-muted-foreground',
                            )}
                        >
                            <CalendarIcon className="text-muted-foreground" />
                            {date ? format(date, 'd MMMM yyyy', { locale: idLocale }) : placeholder}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                            mode="single"
                            locale={idLocale}
                            selected={date}
                            defaultMonth={date}
                            captionLayout="dropdown"
                            startMonth={new Date(startYear, 0)}
                            endMonth={new Date(endYear, 11)}
                            formatters={{
                                formatMonthDropdown: (month) => format(month, 'MMM', { locale: idLocale }),
                            }}
                            onSelect={(next) => {
                                setDate(next);
                                setOpen(false);
                            }}
                        />
                    </PopoverContent>
                </Popover>

                {clearable && date && (
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label="Hapus tanggal"
                        onClick={() => setDate(undefined)}
                    >
                        <X />
                    </Button>
                )}
            </div>

            <InputError message={error} />
        </div>
    );
}
