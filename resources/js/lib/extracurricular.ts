import storage from '@/routes/storage';
import type { Extracurricular } from '@/types';

export const MAX_EXTRACURRICULAR_PHOTOS = 5;

export function coverUrl(extracurricular: Pick<Extracurricular, 'media'>): string | null {
    const first = extracurricular.media?.[0];

    return first ? storage.file({ path: first.image }).url : null;
}

export function photoUrl(path: string): string {
    return storage.file({ path }).url;
}

export function normalizePhone(number: string | number): string {
    const digits = String(number).replace(/\D/g, '');

    return digits.startsWith('0') ? `62${digits.slice(1)}` : digits;
}

export function whatsappUrl(number: string | number): string {
    return `https://wa.me/${normalizePhone(number)}`;
}

export const extracurricularsUrl = '/extracurriculars';

export function extracurricularUrl(id: number): string {
    return `${extracurricularsUrl}/${id}`;
}
