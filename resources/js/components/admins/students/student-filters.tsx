import { router } from '@inertiajs/react';
import { TableSearch } from '@/components/admins/table-search';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { ProfileGrade, ProfileMajor } from '@/types';

type Props = {
    url: string;
    grades: ProfileGrade[];
    majors: ProfileMajor[];
    filters: {
        search: string | null;
        grade: ProfileGrade | null;
        major: ProfileMajor | null;
    };
};

export function StudentFilters({ url, grades, majors, filters }: Props) {
    function handleFilter(next: { grade?: string; major?: string }) {
        router.get(
            url,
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
            <TableSearch url={url} defaultValue={filters.search} placeholder="Cari nama atau email..." className="w-full md:w-80" />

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
        </>
    );
}
