import { Form, Head } from '@inertiajs/react';
import { CalendarClock, Plus } from 'lucide-react';
import { useState } from 'react';
import ScheduleController from '@/actions/App/Http/Controllers/Mentor/ScheduleController';
import { TablePagination } from '@/components/admins/table-pagination';
import { TableSearch } from '@/components/admins/table-search';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { DatePickerField } from '@/components/date-picker-field';
import { ScheduleTable } from '@/components/mentor/schedules/schedule-table';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Empty, EmptyDescription, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { dashboard } from '@/routes';
import { index } from '@/routes/mentor/schedules';
import type { Paginated, Schedule, ScheduleDay } from '@/types';

type Props = {
    schedules: Paginated<Schedule>;
    filters: {
        search: string | null;
    };
};

const dayOptions: { value: ScheduleDay; label: string }[] = [
    { value: 'monday', label: 'Senin' },
    { value: 'tuesday', label: 'Selasa' },
    { value: 'wednesday', label: 'Rabu' },
    { value: 'thursday', label: 'Kamis' },
    { value: 'friday', label: 'Jumat' },
    { value: 'saturday', label: 'Sabtu' },
    { value: 'sunday', label: 'Minggu' },
];

export default function MentorSchedulePage({ schedules, filters }: Props) {
    const [createOpen, setCreateOpen] = useState(false);
    const [createDay, setCreateDay] = useState<ScheduleDay>('monday');

    const [editing, setEditing] = useState<Schedule | null>(null);
    const [editDay, setEditDay] = useState<ScheduleDay>('monday');

    return (
        <>
            <Head title="Jadwal Latihan" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <Heading title="Jadwal Latihan" description="Kelola jadwal latihan ekstrakulikuler kamu" />

                    <Dialog
                        open={createOpen}
                        onOpenChange={(next) => {
                            setCreateOpen(next);
                            if (next) setCreateDay('monday');
                        }}
                    >
                        <DialogTrigger asChild>
                            <Button>
                                <Plus />
                                Tambah Jadwal
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Tambah Jadwal</DialogTitle>
                                <DialogDescription>Buat jadwal latihan baru.</DialogDescription>
                            </DialogHeader>

                            <Form
                                {...ScheduleController.store.form()}
                                options={{ preserveScroll: true }}
                                resetOnSuccess
                                onSuccess={() => setCreateOpen(false)}
                                className="space-y-4"
                            >
                                {({ processing, errors }) => (
                                    <>
                                        <div className="grid gap-2">
                                            <Label htmlFor="create-title">Judul</Label>
                                            <Input id="create-title" name="title" placeholder="Contoh: Latihan rutin" />
                                            <InputError message={errors.title} />
                                        </div>

                                        <div className="grid gap-2">
                                            <Label htmlFor="create-day">Hari</Label>
                                            <Select name="day" value={createDay} onValueChange={(v) => setCreateDay(v as ScheduleDay)}>
                                                <SelectTrigger id="create-day" className="w-full">
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {dayOptions.map((day) => (
                                                        <SelectItem key={day.value} value={day.value}>
                                                            {day.label}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            <InputError message={errors.day} />
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="grid gap-2">
                                                <Label htmlFor="create-start">Jam Mulai</Label>
                                                <Input id="create-start" name="start_time" type="time" />
                                                <InputError message={errors.start_time} />
                                            </div>
                                            <div className="grid gap-2">
                                                <Label htmlFor="create-end">Jam Selesai</Label>
                                                <Input id="create-end" name="end_time" type="time" />
                                                <InputError message={errors.end_time} />
                                            </div>
                                        </div>

                                        <DatePickerField
                                            id="create-date"
                                            name="date"
                                            label="Tanggal (opsional)"
                                            placeholder="Pilih tanggal (opsional)"
                                            clearable
                                            
                                            startYear={new Date().getFullYear() - 1}
                                            endYear={new Date().getFullYear() + 5}
                                            error={errors.date}
                                        />

                                        <DialogFooter className="gap-2">
                                            <DialogClose asChild>
                                                <Button variant="secondary" type="button">
                                                    Batal
                                                </Button>
                                            </DialogClose>
                                            <Button type="submit" disabled={processing}>
                                                Simpan
                                            </Button>
                                        </DialogFooter>
                                    </>
                                )}
                            </Form>
                        </DialogContent>
                    </Dialog>
                </div>

                <Card>
                    <CardHeader>
                        <TableSearch
                            url={index().url}
                            defaultValue={filters.search}
                            placeholder="Cari judul jadwal..."
                            className="w-full sm:w-80"
                        />
                    </CardHeader>
                    <CardContent>
                        {schedules.data.length === 0 ? (
                            <Empty>
                                <EmptyMedia variant="icon">
                                    <CalendarClock />
                                </EmptyMedia>
                                <EmptyTitle>Belum ada jadwal</EmptyTitle>
                                <EmptyDescription>Tambahkan jadwal latihan baru untuk memulai</EmptyDescription>
                            </Empty>
                        ) : (
                            <>
                                <ScheduleTable
                                    schedules={schedules.data}
                                    onEdit={(schedule) => {
                                        setEditing(schedule);
                                        setEditDay(schedule.day);
                                    }}
                                />

                                <TablePagination paginated={schedules} />
                            </>
                        )}
                    </CardContent>
                </Card>
            </div>

            <Dialog open={editing !== null} onOpenChange={(next) => !next && setEditing(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Edit Jadwal</DialogTitle>
                        <DialogDescription>Perbarui data {editing?.title}.</DialogDescription>
                    </DialogHeader>

                    {editing && (
                        <Form
                            {...ScheduleController.update.form(editing.id)}
                            options={{ preserveScroll: true }}
                            onSuccess={() => setEditing(null)}
                            className="space-y-4"
                        >
                            {({ processing, errors }) => (
                                <>
                                    <div className="grid gap-2">
                                        <Label htmlFor="edit-title">Judul</Label>
                                        <Input id="edit-title" name="title" defaultValue={editing.title} />
                                        <InputError message={errors.title} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="edit-day">Hari</Label>
                                        <Select name="day" value={editDay} onValueChange={(v) => setEditDay(v as ScheduleDay)}>
                                            <SelectTrigger id="edit-day" className="w-full">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {dayOptions.map((day) => (
                                                    <SelectItem key={day.value} value={day.value}>
                                                        {day.label}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <InputError message={errors.day} />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="grid gap-2">
                                            <Label htmlFor="edit-start">Jam Mulai</Label>
                                            <Input
                                                id="edit-start"
                                                name="start_time"
                                                type="time"
                                                defaultValue={editing.start_time.slice(0, 5)}
                                            />
                                            <InputError message={errors.start_time} />
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="edit-end">Jam Selesai</Label>
                                            <Input
                                                id="edit-end"
                                                name="end_time"
                                                type="time"
                                                defaultValue={editing.end_time.slice(0, 5)}
                                            />
                                            <InputError message={errors.end_time} />
                                        </div>
                                    </div>

                                    <DatePickerField
                                        id="edit-date"
                                        name="date"
                                        label="Tanggal (opsional)"
                                        placeholder="Pilih tanggal (opsional)"
                                        clearable
                                        defaultValue={editing.date}
                                        startYear={new Date().getFullYear() - 1}
                                        endYear={new Date().getFullYear() + 5}
                                        error={errors.date}
                                    />

                                    <DialogFooter className="gap-2">
                                        <DialogClose asChild>
                                            <Button variant="secondary" type="button">
                                                Batal
                                            </Button>
                                        </DialogClose>
                                        <Button type="submit" disabled={processing}>
                                            Simpan Perubahan
                                        </Button>
                                    </DialogFooter>
                                </>
                            )}
                        </Form>
                    )}
                </DialogContent>
            </Dialog>
        </>
    );
}

MentorSchedulePage.layout = {
    breadcrumbs: [
        { title: 'Dashboard Pembimbing', href: dashboard() },
        { title: 'Jadwal Latihan', href: index() },
    ],
};
