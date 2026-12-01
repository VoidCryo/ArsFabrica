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
import { Cell, LabelList, Pie, PieChart } from 'recharts';

type RegistrationStatusTotal = {
    pending: number;
    rejected: number;
    accepted: number;
};

type Props = {
    data: RegistrationStatusTotal;
};

const chartConfig = {
    count: {
        label: 'Jumlah',
    },
    pending: {
        label: 'Menunggu',
        color: '#fcc800',
    },
    rejected: {
        label: 'Ditolak',
        color: '#ff6467',
    },
    accepted: {
        label: 'Diterima',
        color: '#7367f0',
    },
} satisfies ChartConfig;

export function RegistrationStatusChart({ data }: Props) {
    const chartData = [
        { status: 'pending', label: 'Menunggu', count: data.pending, fill: 'var(--color-pending)' },
        { status: 'rejected', label: 'Ditolak', count: data.rejected, fill: 'var(--color-rejected)' },
        { status: 'accepted', label: 'Diterima', count: data.accepted, fill: 'var(--color-accepted)' },
    ];

    const total = data.pending + data.rejected + data.accepted;

    return (
        <Card className="lg:col-span-1">
            <CardHeader>
                <CardTitle>Pendaftaran</CardTitle>
                <CardDescription>Status pendaftaran siswa ke ekstra</CardDescription>
            </CardHeader>
            <CardContent>
                {total === 0 ? (
                    <div className="flex h-[240px] items-center justify-center text-sm text-muted-foreground">
                        Belum ada data pendaftaran
                    </div>
                ) : (
                    <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[280px]">
                        <PieChart>
                            <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                            <Pie data={chartData} dataKey="count" nameKey="label" strokeWidth={4}>
                                {chartData.map((entry) => (
                                    <Cell key={entry.status} fill={entry.fill} />
                                ))}
                                <LabelList
                                    dataKey="count"
                                    className="fill-background"
                                    stroke="none"
                                    fontSize={12}
                                    fontWeight={600}
                                    formatter={(value: number) => (value > 0 ? value : '')}
                                />
                            </Pie>
                        </PieChart>
                    </ChartContainer>
                )}
                <div className="mt-2 flex items-center justify-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                        <span className="size-2 rounded-full bg-yellow-400" /> Menunggu
                    </span>
                    <span className="flex items-center gap-1.5">
                        <span className="size-2 rounded-full bg-red-400" /> Ditolak
                    </span>
                    <span className="flex items-center gap-1.5">
                        <span className="size-2 rounded-full bg-primary" /> Diterima
                    </span>
                </div>
            </CardContent>
        </Card>
    );
}
