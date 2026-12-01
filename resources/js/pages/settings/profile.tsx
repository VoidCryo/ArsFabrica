import { Form, Head, usePage } from '@inertiajs/react';
import { Camera } from 'lucide-react';
import { useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import ProfileController from '@/actions/App/Http/Controllers/Settings/ProfileController';
import { DatePickerField } from '@/components/date-picker-field';
import { FormSelect, GRADE_OPTIONS, MAJOR_OPTIONS } from '@/components/form-select';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { Textarea } from '@/components/ui/textarea';
import { useInitials } from '@/hooks/use-initials';
import { edit } from '@/routes/profile';
import storage from '@/routes/storage';

type UpdateProfile = {
    avatar: File | null;
    fullname: string;
    bio: string;
    grade: string;
    major: string;
    birthday: string;
    phone_number: string;
};

export default function Profile() {
    const { auth } = usePage().props;
    const profile = auth.profile;
    const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
    const getInitials = useInitials();
    const avatarInput = useRef<HTMLInputElement>(null);

    const birthday = profile?.birthday
        ? String(profile.birthday).slice(0, 10)
        : '';

    const handleAvatarChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];

        if (file) {
            if (avatarPreview) {
                URL.revokeObjectURL(avatarPreview);
            }

            setAvatarPreview(URL.createObjectURL(file));
        }
    };

    return (
        <>
            <Head title="Pengaturan Profil" />
            <h1 className="sr-only">Pengaturan Profil</h1>

            <div className="space-y-6">
                <Heading
                    variant="small"
                    title="Pengaturan Profil"
                    description="Perbarui data diri dan foto profilmu"
                />

                <Form<UpdateProfile>
                    {...ProfileController.update.form()}
                    options={{ preserveScroll: true }}
                    encType="multipart/form-data"
                    className="space-y-6"
                >
                    {({ processing, errors }) => (
                        <>
                            <div className="grid gap-2">
                                <Label htmlFor="avatar">Foto Profil</Label>
                                <div className="flex items-center gap-4">
                                    <Avatar className="size-20 ring-2 ring-secondary">
                                        <AvatarImage
                                            src={
                                                avatarPreview ??
                                                (profile?.avatar
                                                    ? storage.file({ path: profile.avatar }).url
                                                    : undefined)
                                            }
                                            alt={auth.user.name}
                                        />
                                        <AvatarFallback className="text-lg">
                                            {getInitials(auth.user.name)}
                                        </AvatarFallback>
                                    </Avatar>

                                    <div className="space-y-1.5">
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={() => avatarInput.current?.click()}
                                        >
                                            <Camera />
                                            Ganti foto
                                        </Button>
                                        <p className="text-xs text-muted-foreground">
                                            Format JPG, PNG, atau WEBP. Maksimal 5 MB.
                                        </p>
                                    </div>
                                </div>
                                <Input
                                    id="avatar"
                                    name="avatar"
                                    type="file"
                                    accept="image/*"
                                    onChange={handleAvatarChange}
                                    ref={avatarInput}
                                    className="hidden"
                                />
                                <InputError message={errors.avatar} />
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="grid gap-2">
                                    <Label htmlFor="fullname">Nama Lengkap</Label>
                                    <Input
                                        id="fullname"
                                        name="fullname"
                                        defaultValue={profile?.fullname ?? ''}
                                        placeholder="Nama lengkap"
                                    />
                                    <InputError message={errors.fullname} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="phone_number">Nomor Telepon</Label>
                                    <Input
                                        id="phone_number"
                                        name="phone_number"
                                        type="tel"
                                        defaultValue={profile?.phone_number ? String(profile.phone_number) : ''}
                                        placeholder="08xxxxxxxxxx"
                                    />
                                    <InputError message={errors.phone_number} />
                                </div>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="bio">Bio</Label>
                                <Textarea
                                    id="bio"
                                    name="bio"
                                    rows={3}
                                    defaultValue={profile?.bio ?? ''}
                                    placeholder="Ceritakan sedikit tentang dirimu"
                                />
                                <InputError message={errors.bio} />
                            </div>

                            <div className="grid gap-4 sm:grid-cols-3">
                                <DatePickerField
                                    id="birthday"
                                    name="birthday"
                                    label="Tanggal Lahir"
                                    defaultValue={birthday}
                                    error={errors.birthday}
                                />

                                <FormSelect
                                    id="grade"
                                    name="grade"
                                    label="Kelas"
                                    placeholder="Pilih kelas"
                                    options={GRADE_OPTIONS}
                                    defaultValue={profile?.grade}
                                    error={errors.grade}
                                />

                                <FormSelect
                                    id="major"
                                    name="major"
                                    label="Jurusan"
                                    placeholder="Pilih jurusan"
                                    options={MAJOR_OPTIONS}
                                    defaultValue={profile?.major}
                                    error={errors.major}
                                />
                            </div>

                            <Button disabled={processing}>
                                {processing && <Spinner />}
                                Simpan Perubahan
                            </Button>
                        </>
                    )}
                </Form>
            </div>
        </>
    );
}

Profile.layout = {
    breadcrumbs: [
        {
            title: 'Pengaturan Profil',
            href: edit(),
        },
    ],
};
