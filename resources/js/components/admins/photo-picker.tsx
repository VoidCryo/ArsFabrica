import { ImagePlus, Star, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const MAX_FILE_SIZE = 5 * 1024 * 1024;

type Props = {
    name?: string;
    max: number;
    firstIsCover?: boolean;
};

export function PhotoPicker({ name = 'photos[]', max, firstIsCover = true }: Props) {
    const [files, setFiles] = useState<File[]>([]);
    const [message, setMessage] = useState<string | null>(null);
    const pickerRef = useRef<HTMLInputElement>(null);
    const submitRef = useRef<HTMLInputElement>(null);

    const previews = useMemo(() => files.map((file) => URL.createObjectURL(file)), [files]);

    useEffect(() => {
        return () => previews.forEach((url) => URL.revokeObjectURL(url));
    }, [previews]);

    useEffect(() => {
        if (!submitRef.current) return;

        const transfer = new DataTransfer();
        files.forEach((file) => transfer.items.add(file));
        submitRef.current.files = transfer.files;
    }, [files]);

    const slotsLeft = Math.max(0, max - files.length);

    function handlePick(event: React.ChangeEvent<HTMLInputElement>) {
        const picked = Array.from(event.target.files ?? []);
        event.target.value = '';

        if (picked.length === 0) return;

        const problems: string[] = [];
        const valid = picked.filter((file) => {
            if (!file.type.startsWith('image/')) {
                problems.push(`${file.name} bukan gambar`);

                return false;
            }
            if (file.size > MAX_FILE_SIZE) {
                problems.push(`${file.name} lebih dari 5 MB`);

                return false;
            }

            return true;
        });

        const accepted = valid.slice(0, slotsLeft);
        if (valid.length > accepted.length) {
            problems.push(`Maksimal ${max} foto, sisanya diabaikan`);
        }

        setMessage(problems.length > 0 ? problems.join('. ') + '.' : null);
        if (accepted.length > 0) setFiles((current) => [...current, ...accepted]);
    }

    function remove(index: number) {
        setMessage(null);
        setFiles((current) => current.filter((_, i) => i !== index));
    }

    function makeMain(index: number) {
        setFiles((current) => [current[index], ...current.filter((_, i) => i !== index)]);
    }

    return (
        <div className="space-y-2">
            <input ref={submitRef} type="file" name={name} multiple className="hidden" tabIndex={-1} aria-hidden />
            <input ref={pickerRef} type="file" accept="image/*" multiple className="hidden" onChange={handlePick} />

            {files.length > 0 && (
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                    {files.map((file, index) => (
                        <div key={`${file.name}-${file.lastModified}-${index}`} className="space-y-1">
                            <div className="relative aspect-square overflow-hidden rounded-md border">
                                <img src={previews[index]} alt={file.name} className="h-full w-full object-cover" />
                                {index === 0 && firstIsCover && (
                                    <Badge className="absolute bottom-1 left-1 px-1.5 py-0 text-[10px]">Utama</Badge>
                                )}
                                <button
                                    type="button"
                                    onClick={() => remove(index)}
                                    aria-label={`Hapus ${file.name}`}
                                    className="absolute top-1 right-1 rounded-full bg-black/60 p-1 text-white"
                                >
                                    <X className="size-3" />
                                </button>
                            </div>
                            {index > 0 && firstIsCover && (
                                <button
                                    type="button"
                                    onClick={() => makeMain(index)}
                                    className="flex w-full items-center justify-center gap-1 text-[11px] text-muted-foreground hover:text-foreground"
                                >
                                    <Star className="size-3" />
                                    Jadikan utama
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            )}

            <div className="flex flex-wrap items-center gap-3">
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={slotsLeft === 0}
                    onClick={() => pickerRef.current?.click()}
                >
                    <ImagePlus />
                    Tambah foto
                </Button>
                <span className="text-xs text-muted-foreground">
                    {files.length}/{max} dipilih
                    {firstIsCover && files.length > 0 ? ' · foto pertama jadi foto utama' : ''}
                </span>
            </div>

            {message && <p className="text-xs text-destructive">{message}</p>}
        </div>
    );
}
