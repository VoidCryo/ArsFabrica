import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Empty, EmptyDescription, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import {
    Item,
    ItemActions,
    ItemContent,
    ItemGroup,
    ItemMedia,
    ItemTitle,
} from '@/components/ui/item';
import { SportShoe, Trophy } from 'lucide-react';

type ExtracurricularWithStudentCount = {
    id: number;
    name: string;
    students_count: number;
};

type Props = {
    extracurriculars: ExtracurricularWithStudentCount[];
};

export function ExtracurricularList({ extracurriculars }: Props) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Ekstrakulikuler Diampu</CardTitle>
                <CardDescription>Jumlah siswa aktif per ekstrakulikuler</CardDescription>
            </CardHeader>
            <CardContent>
                {extracurriculars.length === 0 ? (
                    <Empty>
                        <EmptyMedia variant="icon">
                            <SportShoe />
                        </EmptyMedia>
                        <EmptyTitle>Belum ada ekstrakulikuler</EmptyTitle>
                        <EmptyDescription>Anda belum ditugaskan sebagai pembimbing</EmptyDescription>
                    </Empty>
                ) : (
                    <ItemGroup className="gap-2">
                        {extracurriculars.map((extra) => (
                            <Item key={extra.id} variant="outline">
                                <ItemMedia variant="icon">
                                    <Trophy className="size-4" />
                                </ItemMedia>
                                <ItemContent>
                                    <ItemTitle>{extra.name}</ItemTitle>
                                </ItemContent>
                                <ItemActions>
                                    <span className="text-sm font-medium tabular-nums text-muted-foreground">
                                        {extra.students_count} siswa
                                    </span>
                                </ItemActions>
                            </Item>
                        ))}
                    </ItemGroup>
                )}
            </CardContent>
        </Card>
    );
}
