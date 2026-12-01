import { useState } from 'react';
import InputError from '@/components/input-error';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

type Props = {
    id: string;
    name: string;
    label: string;
    placeholder: string;
    options: readonly string[];
    defaultValue?: string | null;
    error?: string;
};

/**
 * Select yang ikut terkirim bersama <Form> lewat input hidden.
 */
export function FormSelect({
    id,
    name,
    label,
    placeholder,
    options,
    defaultValue,
    error,
}: Props) {
    const [value, setValue] = useState<string>(defaultValue ?? '');

    return (
        <div className="grid gap-2">
            <Label htmlFor={id}>{label}</Label>
            <input type="hidden" name={name} value={value} />
            <Select value={value} onValueChange={setValue}>
                <SelectTrigger id={id} className="w-full">
                    <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent>
                    {options.map((option) => (
                        <SelectItem key={option} value={option}>
                            {option}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
            <InputError message={error} />
        </div>
    );
}

export const GRADE_OPTIONS = ['X', 'XI', 'XII'] as const;
export const MAJOR_OPTIONS = [
    'PPLG',
    'DKV',
    'KCS',
    'Kuliner',
    'Perhotelan',
    'Busana',
] as const;
