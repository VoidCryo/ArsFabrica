import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    ChartConfig,
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from '@/components/ui/chart';
import { Empty, EmptyDescription, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import { BarChart3 } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, LabelList, XAxis, YAxis } from 'recharts';

type ExtracurricularStudent = {
    id: number;
    name: string;
    active_students: number;
};

type Props = {
    data: ExtracurricularStudent[];
};

const chartConfig = {
    active_students: {
        label: 'Siswa Aktif',
        color: '#7367f0',
    },
} satisfies ChartConfig;

export function ExtracurricularStudentBarChart({ data }: Props) {
    const hasData = data.length > 0 && data.some((item) => item.active_students > 0);

    return (
        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>Siswa Aktif per Ekstrakulikuler</CardTitle>
                <CardDescription>Jumlah siswa dengan status pendaftaran diterima</CardDescription>
            </CardHeader>
            <CardContent>
                {!hasData ? (
                    <Empty>
                        <EmptyMedia variant="icon">
                            <BarChart3 />
                        </EmptyMedia>
                        <EmptyTitle>Belum ada data</EmptyTitle>
                        <EmptyDescription>Data akan muncul setelah ada siswa yang diterima</EmptyDescription>
                    </Empty>
                ) : (
                    <ChartContainer config={chartConfig} className="max-h-[300px] w-full">
                        <BarChart data={data} margin={{ top: 20 }}>
                            <CartesianGrid vertical={false} />
                            <XAxis
                                dataKey="name"
                                tickLine={false}
                                axisLine={false}
                                tickMargin={8}
                                interval={0}
                                angle={-20}
                                textAnchor="end"
                                height={60}
                            />
                            <YAxis allowDecimals={false} tickLine={false} axisLine={false} width={30} />
                            <ChartTooltip
                                cursor={false}
                                content={
                                    <ChartTooltipContent
                                        labelFormatter={(_, payload) => payload?.[0]?.payload?.name}
                                    />
                                }
                            />
                            <Bar dataKey="active_students" fill="var(--color-active_students)" radius={[6, 6, 0, 0]}>
                                <LabelList dataKey="active_students" position="top" className="fill-foreground" fontSize={12} />
                            </Bar>
                        </BarChart>
                    </ChartContainer>
                )}
            </CardContent>
        </Card>
    );
}
