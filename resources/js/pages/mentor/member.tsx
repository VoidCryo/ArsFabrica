import { Head, router } from '@inertiajs/react';
import { Users } from 'lucide-react';
import { useState } from 'react';
import { TablePagination } from '@/components/admins/table-pagination';
import { TableSearch } from '@/components/admins/table-search';
import Heading from '@/components/heading';
import { MemberDetailDialog } from '@/components/mentor/members/member-detail-dialog';
import { MemberTable } from '@/components/mentor/members/member-table';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Empty, EmptyDescription, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { dashboard } from '@/routes';
import { index } from '@/routes/mentor/members';
import type { Paginated, ProfileGrade, ProfileMajor, Registration } from '@/types';

type Props = {
    members: Paginated<Registration>;
    grades: ProfileGrade[];
    majors: ProfileMajor[];
    filters: {
        search: string | null;
        grade: ProfileGrade | null;
        major: ProfileMajor | null;
    };
};

export default function MentorMemberPage({ members, grades, majors, filters }: Props) {
    const [detailing, setDetailing] = useState<Registration | null>(null);

    function handleFilter(next: { grade?: string; major?: string }) {
        router.get(
            index().url,
            {
                search: filters.search || undefined,
                grade: next.grade !== undefined ? (next.grade === 'all' ? undefined : next.grade) : filters.grade || undefined,
                major: next.major !== undefined ? (next.major === 'all' ? undefined : next.major) : filters.major || undefined,
            },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    }

    return (
        <>
            <Head title="Kelola Anggota" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <Heading title="Kelola Anggota" description="Kelola siswa yang tergabung di ekstrakulikuler kamu" />

                <Card>
                    <CardHeader className="flex-col gap-3 md:flex-row md:flex-wrap md:items-center md:gap-4">
                        <TableSearch
                            url={index().url}
                            defaultValue={filters.search}
                            placeholder="Cari nama atau email..."
                            className="w-full md:w-80"
                        />

                        <Select value={filters.grade ?? 'all'} onValueChange={(value) => handleFilter({ grade: value })}>
                            <SelectTrigger className="w-full md:w-40">
                                <SelectValue placeholder="Semua kelas" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">Semua kelas</SelectItem>
                                {grades.map((grade) => (
                                    <SelectItem key={grade} value={grade}>
                                        {grade}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                        <Select value={filters.major ?? 'all'} onValueChange={(value) => handleFilter({ major: value })}>
                            <SelectTrigger className="w-full md:w-48">
                                <SelectValue placeholder="Semua jurusan" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">Semua jurusan</SelectItem>
                                {majors.map((major) => (
                                    <SelectItem key={major} value={major}>
                                        {major}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </CardHeader>
                    <CardContent>
                        {members.data.length === 0 ? (
                            <Empty>
                                <EmptyMedia variant="icon">
                                    <Users />
                                </EmptyMedia>
                                <EmptyTitle>Belum ada anggota</EmptyTitle>
                                <EmptyDescription>Anggota yang diterima akan muncul di sini</EmptyDescription>
                            </Empty>
                        ) : (
                            <>
                                <MemberTable members={members.data} onDetail={setDetailing} />

                                <TablePagination paginated={members} />
                            </>
                        )}
                    </CardContent>
                </Card>
            </div>

            <MemberDetailDialog member={detailing} onClose={() => setDetailing(null)} />
        </>
    );
}

MentorMemberPage.layout = {
    breadcrumbs: [
        { title: 'Dashboard Pembimbing', href: dashboard() },
        { title: 'Kelola Anggota', href: index() },
    ],
};
