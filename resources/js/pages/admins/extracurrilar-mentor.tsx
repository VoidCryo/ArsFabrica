import { Form, Head } from "@inertiajs/react";
import { Plus, UserCheck } from "lucide-react";
import { useState } from "react";
import ExtracurricularMentorController from "@/actions/App/Http/Controllers/Admins/ExtracurricularMentorController";
import { ExtracurricularMentorTable } from "@/components/admins/extracurricular-mentors/extracurricular-mentor-table";
import { SearchableSelect } from "@/components/admins/searchable-select";
import { TablePagination } from "@/components/admins/table-pagination";
import { TableSearch } from "@/components/admins/table-search";
import Heading from "@/components/heading";
import InputError from "@/components/input-error";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import {
    Empty,
    EmptyDescription,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";
import { Label } from "@/components/ui/label";
import { dashboard } from "@/routes/admin";
import { index } from "@/routes/admin/extracurricular-mentors";
import type {
    Extracurricular,
    ExtracurricularMentor,
    Paginated,
    User,
} from "@/types";

type Props = {
    extracurrilar_mentors: Paginated<ExtracurricularMentor>;
    mentors: Paginated<User>;
    extracurriculars: Paginated<Extracurricular>;
    filters: {
        search: string | null;
        mentorSearch: string | null;
        extracurricularSearch: string | null;
    };
};

export default function ExtracurricularMentorPage({
    extracurrilar_mentors,
    mentors,
    extracurriculars,
    filters,
}: Props) {
    const [createOpen, setCreateOpen] = useState(false);
    const [mentorId, setMentorId] = useState<number | null>(null);
    const [extracurricularId, setExtracurricularId] = useState<number | null>(
        null,
    );

    return (
        <>
            <Head title="Kelola Pembimbing Ekstrakulikuler" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <Heading
                        title="Kelola Pembimbing Ekstrakulikuler"
                        description="Tugaskan pembimbing untuk setiap ekstrakulikuler"
                    />

                    <Dialog
                        open={createOpen}
                        onOpenChange={(next) => {
                            setCreateOpen(next);
                            if (!next) {
                                setMentorId(null);
                                setExtracurricularId(null);
                            }
                        }}
                    >
                        <DialogTrigger asChild>
                            <Button>
                                <Plus />
                                Tugaskan Pembimbing
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Tugaskan Pembimbing</DialogTitle>
                                <DialogDescription>
                                    Pilih pembimbing dan ekstrakulikuler yang
                                    akan ditugaskan. Ketik untuk mencari.
                                </DialogDescription>
                            </DialogHeader>

                            <Form
                                {...ExtracurricularMentorController.store.form()}
                                options={{ preserveScroll: true }}
                                resetOnSuccess
                                onSuccess={() => {
                                    setCreateOpen(false);
                                    setMentorId(null);
                                    setExtracurricularId(null);
                                }}
                                className="space-y-4"
                            >
                                {({ processing, errors }) => (
                                    <>
                                        <div className="grid gap-2">
                                            <Label>Pembimbing</Label>
                                            <SearchableSelect
                                                name="user_id"
                                                value={mentorId}
                                                onValueChange={setMentorId}
                                                options={mentors.data.map(
                                                    (mentor) => ({
                                                        id: mentor.id,
                                                        label: mentor.name,
                                                        description:
                                                            mentor.email,
                                                    }),
                                                )}
                                                searchUrl={index().url}
                                                searchParam="mentor-search"
                                                only={["mentors"]}
                                                placeholder="Cari & pilih pembimbing"
                                                searchPlaceholder="Cari nama pembimbing..."
                                                emptyText="Pembimbing tidak ditemukan"
                                            />
                                            <InputError
                                                message={errors.user_id}
                                            />
                                        </div>

                                        <div className="grid gap-2">
                                            <Label>Ekstrakulikuler</Label>
                                            <SearchableSelect
                                                name="extracurricular_id"
                                                value={extracurricularId}
                                                onValueChange={
                                                    setExtracurricularId
                                                }
                                                options={extracurriculars.data.map(
                                                    (extracurricular) => ({
                                                        id: extracurricular.id,
                                                        label: extracurricular.name,
                                                    }),
                                                )}
                                                searchUrl={index().url}
                                                searchParam="extracurrilar-search"
                                                only={["extracurriculars"]}
                                                placeholder="Cari & pilih ekstrakulikuler"
                                                searchPlaceholder="Cari nama ekstrakulikuler..."
                                                emptyText="Ekstrakulikuler tidak ditemukan"
                                            />
                                            <InputError
                                                message={
                                                    errors.extracurricular_id
                                                }
                                            />
                                        </div>

                                        <DialogFooter className="gap-2">
                                            <DialogClose asChild>
                                                <Button
                                                    variant="secondary"
                                                    type="button"
                                                >
                                                    Batal
                                                </Button>
                                            </DialogClose>
                                            <Button
                                                type="submit"
                                                disabled={processing}
                                            >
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
                            placeholder="Cari nama pembimbing atau ekstrakulikuler..."
                            className="w-full sm:w-80"
                        />
                    </CardHeader>
                    <CardContent>
                        {extracurrilar_mentors.data.length === 0 ? (
                            <Empty>
                                <EmptyMedia variant="icon">
                                    <UserCheck />
                                </EmptyMedia>
                                <EmptyTitle>
                                    Belum ada pembimbing ditugaskan
                                </EmptyTitle>
                                <EmptyDescription>
                                    Tugaskan pembimbing ke ekstrakulikuler untuk
                                    memulai
                                </EmptyDescription>
                            </Empty>
                        ) : (
                            <>
                                <ExtracurricularMentorTable assignments={extracurrilar_mentors.data} />

                                <TablePagination
                                    paginated={extracurrilar_mentors}
                                />
                            </>
                        )}
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

ExtracurricularMentorPage.layout = {
    breadcrumbs: [
        { title: "Dashboard Admin", href: dashboard() },
        { title: "Kelola Pembimbing Ekstrakulikuler", href: index() },
    ],
};
