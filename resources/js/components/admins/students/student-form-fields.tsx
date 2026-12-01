import { useState } from 'react';
import InputError from '@/components/input-error';
import { DatePickerField } from '@/components/date-picker-field';
import PasswordInput from '@/components/password-input';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import type { ProfileGrade, ProfileMajor, User } from '@/types';

type Props = {
    mode: 'create' | 'edit';
    grades: ProfileGrade[];
    majors: ProfileMajor[];
    errors: Record<string, string>;
    student?: User | null;
};

export function StudentFormFields({ mode, grades, majors, errors, student }: Props) {
    const isEdit = mode === 'edit';
    const [grade, setGrade] = useState<ProfileGrade | ''>(student?.profile?.grade ?? '');
    const [major, setMajor] = useState<ProfileMajor | ''>(student?.profile?.major ?? '');

    const birthday = student?.profile?.birthday ? new Date(student.profile.birthday).toISOString().slice(0, 10) : '';

    return (
        <>
            <div className="grid gap-2">
                <Label htmlFor={`${mode}-fullname`}>Nama Lengkap</Label>
                <Input
                    id={`${mode}-fullname`}
                    name="fullname"
                    placeholder="Nama lengkap siswa"
                    defaultValue={student?.profile?.fullname ?? ''}
                />
                <InputError message={errors.fullname} />
            </div>

            <div className="grid gap-2">
                <Label htmlFor={`${mode}-name`}>Nama Akun</Label>
                <Input id={`${mode}-name`} name="name" placeholder="Nama untuk login" defaultValue={student?.name ?? ''} />
                <InputError message={errors.name} />
            </div>

            <div className="grid gap-2">
                <Label htmlFor={`${mode}-email`}>Email</Label>
                <Input id={`${mode}-email`} name="email" type="email" placeholder="Email" defaultValue={student?.email ?? ''} />
                <InputError message={errors.email} />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                    <Label htmlFor={`${mode}-grade`}>Kelas</Label>
                    <Select name="grade" value={grade} onValueChange={(value) => setGrade(value as ProfileGrade)}>
                        <SelectTrigger id={`${mode}-grade`} className="w-full">
                            <SelectValue placeholder="Pilih kelas" />
                        </SelectTrigger>
                        <SelectContent>
                            {grades.map((item) => (
                                <SelectItem key={item} value={item}>
                                    {item}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <InputError message={errors.grade} />
                </div>

                <div className="grid gap-2">
                    <Label htmlFor={`${mode}-major`}>Jurusan</Label>
                    <Select name="major" value={major} onValueChange={(value) => setMajor(value as ProfileMajor)}>
                        <SelectTrigger id={`${mode}-major`} className="w-full">
                            <SelectValue placeholder="Pilih jurusan" />
                        </SelectTrigger>
                        <SelectContent>
                            {majors.map((item) => (
                                <SelectItem key={item} value={item}>
                                    {item}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <InputError message={errors.major} />
                </div>
            </div>

            <DatePickerField
                id={`${mode}-birthday`}
                name="birthday"
                label="Tanggal Lahir"
                defaultValue={birthday}
                error={errors.birthday}
            />

            <div className="grid gap-2">
                <Label htmlFor={`${mode}-phone`}>No. Telepon</Label>
                <Input
                    id={`${mode}-phone`}
                    name="phone_number"
                    placeholder="08xxxxxxxxxx"
                    defaultValue={student?.profile?.phone_number ?? ''}
                />
                <InputError message={errors.phone_number} />
            </div>

            <div className="grid gap-2">
                <Label htmlFor={`${mode}-bio`}>Bio</Label>
                <Textarea id={`${mode}-bio`} name="bio" placeholder="Bio (opsional)" defaultValue={student?.profile?.bio ?? ''} />
                <InputError message={errors.bio} />
            </div>

            <div className="grid gap-2">
                <Label htmlFor={`${mode}-avatar`}>{isEdit ? 'Avatar (kosongkan jika tidak diubah)' : 'Avatar'}</Label>
                <Input id={`${mode}-avatar`} name="avatar" type="file" accept="image/*" />
                <InputError message={errors.avatar} />
            </div>

            <div className="grid gap-2">
                <Label htmlFor={`${mode}-password`}>{isEdit ? 'Password baru (opsional)' : 'Password'}</Label>
                <PasswordInput
                    id={`${mode}-password`}
                    name="password"
                    placeholder={isEdit ? 'Kosongkan jika tidak diubah' : 'Password'}
                    autoComplete="new-password"
                />
                <InputError message={errors.password} />
            </div>

            <div className="grid gap-2">
                <Label htmlFor={`${mode}-password-confirmation`}>Konfirmasi Password</Label>
                <PasswordInput
                    id={`${mode}-password-confirmation`}
                    name="password_confirmation"
                    placeholder={isEdit ? 'Ulangi password baru' : 'Ulangi password'}
                    autoComplete="new-password"
                />
            </div>
        </>
    );
}
