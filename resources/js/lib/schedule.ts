import { format } from 'date-fns';
import { id as idLocale } from 'date-fns/locale';
import type { Schedule, ScheduleDay } from '@/types';

export const dayLabel: Record<ScheduleDay, string> = {
    monday: 'Senin',
    tuesday: 'Selasa',
    wednesday: 'Rabu',
    thursday: 'Kamis',
    friday: 'Jumat',
    saturday: 'Sabtu',
    sunday: 'Minggu',
};

const dayIndex: Record<ScheduleDay, number> = {
    sunday: 0,
    monday: 1,
    tuesday: 2,
    wednesday: 3,
    thursday: 4,
    friday: 5,
    saturday: 6,
};

export function parseDate(value: string): Date {
    const [year, month, day] = value.slice(0, 10).split('-').map(Number);

    return new Date(year, month - 1, day);
}

export function formatScheduleDate(date: string | null): string {
    return date ? format(parseDate(date), 'd MMM yyyy', { locale: idLocale }) : '-';
}

export function schedulesOn(schedules: Schedule[], date: Date): Schedule[] {
    const key = format(date, 'yyyy-MM-dd');

    return schedules
        .filter((schedule) => (schedule.date ? schedule.date.slice(0, 10) === key : dayIndex[schedule.day] === date.getDay()))
        .sort((a, b) => a.start_time.localeCompare(b.start_time));
}
