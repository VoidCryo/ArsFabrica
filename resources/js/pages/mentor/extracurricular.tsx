import { Form, Head, router } from '@inertiajs/react';
import { X } from 'lucide-react';
import ExtracurricularController from '@/actions/App/Http/Controllers/Mentor/ExtracurricularController';
import { PhotoPicker } from '@/components/admins/photo-picker';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { MAX_EXTRACURRICULAR_PHOTOS as MAX_PHOTOS, photoUrl } from '@/lib/extracurricular';
import { dashboard } from '@/routes';
import { index } from '@/routes/mentor/extracurricular';
import type { Extracurricular } from '@/types';

type Props = {
    extracurricular: Extracurricular;
};

function photoError(errors: Record<string, string>): string | undefined {
    const key = Object.keys(errors).find((k) => k === 'photos' || k.startsWith('photos.'));

    return key ? errors[key] : undefined;
}

export default function MentorExtracurricularPage({ extracurricular }: Props) {
    const media = extracurricular.media ?? [];
    const slotsLeft = Math.max(0, MAX_PHOTOS - media.length);

    return (
        <>
            <Head title="Kelola Ekstrakulikuler" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <Heading
                    title="Kelola Ekstrakulikuler"
                    description={`Perbarui deskripsi, jadwal, dan foto ${extracurricular.name}`}
                />

                <Card className="max-w-xl">
                    <CardContent className="pt-6">
                        <Form
                            {...ExtracurricularController.update.form()}
                            options={{ preserveScroll: true }}
                            encType="multipart/form-data"
                            className="space-y-4"
                        >
                            {({ processing, errors }) => (
                                <>
                                    <div className="grid gap-2">
                                        <Label htmlFor="description">Deskripsi</Label>
                                        <Textarea
                                            id="description"
                                            name="description"
                                            rows={6}
                                            defaultValue={extracurricular.description ?? ''}
                                            placeholder="Ceritakan tentang ekstrakulikuler ini"
                                        />
                                        <InputError message={errors.description} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="schedule_info">Jadwal</Label>
                                        <Input
                                            id="schedule_info"
                                            name="schedule_info"
                                            defaultValue={extracurricular.schedule_info ?? ''}
                                            placeholder="Contoh: Senin & Rabu, 15.00 - 17.00 WIB"
                                        />
                                        <InputError message={errors.schedule_info} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label>
                                            Foto ({media.length}/{MAX_PHOTOS})
                                        </Label>

                                        {media.length > 0 && (
                                            <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                                                {media.map((photo, position) => (
                                                    <div
                                                        key={photo.id}
                                                        className="relative aspect-square overflow-hidden rounded-md border"
                                                    >
                                                        {position === 0 && (
                                                            <Badge className="absolute bottom-1 left-1 z-10 px-1.5 py-0 text-[10px]">
                                                                Utama
                                                            </Badge>
                                                        )}
                                                        <img
                                                            src={photoUrl(photo.image)}
                                                            alt="Foto ekstrakulikuler"
                                                            className="h-full w-full object-cover"
                                                        />
                                                        <button
                                                            type="button"
                                                            aria-label="Hapus foto"
                                                            onClick={() =>
                                                                router.delete(`/mentor/extracurricular/media/${photo.id}`, {
                                                                    preserveScroll: true,
                                                                })
                                                            }
                                                            className="absolute top-1 right-1 rounded-full bg-black/60 p-1 text-white"
                                                        >
                                                            <X className="size-3" />
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        {slotsLeft > 0 ? (
                                            <PhotoPicker key={media.length} max={slotsLeft} firstIsCover={media.length === 0} />
                                        ) : (
                                            <p className="text-xs text-muted-foreground">
                                                Sudah mencapai batas maksimal {MAX_PHOTOS} foto. Hapus salah satu untuk
                                                menambah foto baru.
                                            </p>
                                        )}
                                        <InputError message={photoError(errors)} />
                                    </div>

                                    <Button type="submit" disabled={processing}>
                                        Simpan Perubahan
                                    </Button>
                                </>
                            )}
                        </Form>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

MentorExtracurricularPage.layout = {
    breadcrumbs: [
        { title: 'Dashboard Pembimbing', href: dashboard() },
        { title: 'Kelola Ekstrakulikuler', href: index() },
    ],
};
