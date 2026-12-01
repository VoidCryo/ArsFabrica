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
import { Trophy } from 'lucide-react';

type TopExtracurricular = {
    id: number;
    name: string;
    students_count: number;
};

type Props = {
    extracurriculars: TopExtracurricular[];
};

export function TopExtracurricularList({ extracurriculars }: Props) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Ekstrakulikuler Terpopuler</CardTitle>
                <CardDescription>Diurutkan berdasarkan jumlah pendaftar</CardDescription>
            </CardHeader>
            <CardContent>
                {extracurriculars.length === 0 ? (
                    <Empty>
                        <EmptyMedia variant="icon">
                            <Trophy />
                        </EmptyMedia>
                        <EmptyTitle>Belum ada data</EmptyTitle>
                        <EmptyDescription>Data akan muncul setelah ada pendaftar</EmptyDescription>
                    </Empty>
                ) : (
                    <ItemGroup className="gap-2">
                        {extracurriculars.map((extra, index) => (
                            <Item key={extra.id} variant="outline">
                                <ItemMedia variant="icon">
                                    <span className="text-sm font-semibold">#{index + 1}</span>
                                </ItemMedia>
                                <ItemContent>
                                    <ItemTitle>{extra.name}</ItemTitle>
                                </ItemContent>
                                <ItemActions>
                                    <span className="text-sm font-medium tabular-nums text-muted-foreground">
                                        {extra.students_count} pendaftar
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
