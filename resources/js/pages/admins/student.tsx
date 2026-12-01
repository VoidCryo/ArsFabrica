import { Head } from '@inertiajs/react';
import { GraduationCap } from 'lucide-react';
import { useState } from 'react';
import { StudentCreateDialog } from '@/components/admins/students/student-create-dialog';
import { StudentDetailDialog } from '@/components/admins/students/student-detail-dialog';
import { StudentEditDialog } from '@/components/admins/students/student-edit-dialog';
import { StudentFilters } from '@/components/admins/students/student-filters';
import { StudentTable } from '@/components/admins/students/student-table';
import { TablePagination } from '@/components/admins/table-pagination';
import Heading from '@/components/heading';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Empty, EmptyDescription, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import { dashboard } from '@/routes/admin';
import { index } from '@/routes/admin/students';
import type { Paginated, ProfileGrade, ProfileMajor, User } from '@/types';

type Props = {
    students: Paginated<User>;
    grades: ProfileGrade[];
    majors: ProfileMajor[];
    filters: {
        search: string | null;
        grade: ProfileGrade | null;
        major: ProfileMajor | null;
    };
};

export default function StudentPage({ students, grades, majors, filters }: Props) {
    const [detailing, setDetailing] = useState<User | null>(null);
    const [editing, setEditing] = useState<User | null>(null);

    return (
        <>
            <Head title="Kelola Siswa" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <Heading title="Kelola Siswa" description="Kelola akun dan data siswa" />
                    <StudentCreateDialog grades={grades} majors={majors} />
                </div>

                <Card>
                    <CardHeader className="flex-col gap-3 md:flex-row md:flex-wrap md:items-center md:gap-4">
                        <StudentFilters url={index().url} grades={grades} majors={majors} filters={filters} />
                    </CardHeader>
                    <CardContent>
                        {students.data.length === 0 ? (
                            <Empty>
                                <EmptyMedia variant="icon">
                                    <GraduationCap />
                                </EmptyMedia>
                                <EmptyTitle>Belum ada siswa</EmptyTitle>
                                <EmptyDescription>Tambahkan siswa baru untuk memulai</EmptyDescription>
                            </Empty>
                        ) : (
                            <>
                                <StudentTable students={students.data} onDetail={setDetailing} onEdit={setEditing} />
                                <TablePagination paginated={students} />
                            </>
                        )}
                    </CardContent>
                </Card>
            </div>

            <StudentDetailDialog student={detailing} onClose={() => setDetailing(null)} />
            <StudentEditDialog student={editing} grades={grades} majors={majors} onClose={() => setEditing(null)} />
        </>
    );
}

StudentPage.layout = {
    breadcrumbs: [
        { title: 'Dashboard Admin', href: dashboard() },
        { title: 'Kelola Siswa', href: index() },
    ],
};
