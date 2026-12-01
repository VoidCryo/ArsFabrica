import { Form, Head, usePage } from '@inertiajs/react';
import { Camera } from 'lucide-react';
import { useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import { DatePickerField } from '@/components/date-picker-field';
import { FormSelect, GRADE_OPTIONS, MAJOR_OPTIONS } from '@/components/form-select';
import InputError from '@/components/input-error';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { Textarea } from '@/components/ui/textarea';
import { useInitials } from '@/hooks/use-initials';
import { store } from '@/routes/profile';

type CreateProfile = {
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
    const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
    const getInitials = useInitials();
    const avatarInput = useRef<HTMLInputElement>(null);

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
            <Head title="Lengkapi Profil" />
            <Form<CreateProfile>
                {...store.form()}
                disableWhileProcessing
                encType="multipart/form-data"
                className="flex flex-col gap-6"
            >
                {({ processing, errors }) => (
                    <div className="grid gap-5">
                        <div className="grid justify-items-center gap-3">
                            <Avatar className="size-20 ring-2 ring-secondary">
                                <AvatarImage
                                    src={avatarPreview ?? undefined}
                                    alt={auth.user.name}
                                />
                                <AvatarFallback className="text-lg">
                                    {getInitials(auth.user.name)}
                                </AvatarFallback>
                            </Avatar>
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => avatarInput.current?.click()}
                            >
                                <Camera />
                                Pilih foto profil
                            </Button>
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

                        <div className="grid gap-2">
                            <Label htmlFor="fullname">Nama Lengkap</Label>
                            <Input
                                id="fullname"
                                type="text"
                                name="fullname"
                                placeholder="Nama lengkap"
                            />
                            <InputError message={errors.fullname} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="phone_number">Nomor Telepon</Label>
                            <Input
                                id="phone_number"
                                type="tel"
                                name="phone_number"
                                placeholder="08xxxxxxxxxx"
                            />
                            <InputError message={errors.phone_number} />
                        </div>

                        <DatePickerField
                            id="birthday"
                            name="birthday"
                            label="Tanggal Lahir"
                            error={errors.birthday}
                        />

                        <div className="grid grid-cols-2 gap-4">
                            <FormSelect
                                id="grade"
                                name="grade"
                                label="Kelas"
                                placeholder="Pilih kelas"
                                options={GRADE_OPTIONS}
                                error={errors.grade}
                            />
                            <FormSelect
                                id="major"
                                name="major"
                                label="Jurusan"
                                placeholder="Pilih jurusan"
                                options={MAJOR_OPTIONS}
                                error={errors.major}
                            />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="bio">Bio</Label>
                            <Textarea
                                id="bio"
                                name="bio"
                                rows={3}
                                placeholder="Ceritakan sedikit tentang dirimu (opsional)"
                            />
                            <InputError message={errors.bio} />
                        </div>

                        <Button
                            type="submit"
                            className="mt-2 w-full"
                            data-test="register-user-button"
                        >
                            {processing && <Spinner />}
                            Simpan Profil
                        </Button>
                    </div>
                )}
            </Form>
        </>
    );
}

Profile.layout = {
    title: 'Lengkapi profilmu',
    description: 'Isi data dirimu terlebih dahulu sebelum mulai menggunakan aplikasi',
};
