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
import { Cell, Pie, PieChart } from 'recharts';

type AttendanceStatusTotal = {
    present: number;
    alpha: number;
    sick: number;
    permission: number;
};

type Props = {
    title?: string;
    description?: string;
    data: AttendanceStatusTotal;
    className?: string;
};

const chartConfig = {
    count: {
        label: 'Jumlah',
    },
    present: {
        label: 'Hadir',
        color: '#7367f0',
    },
    alpha: {
        label: 'Alpha',
        color: '#ff6467',
    },
    sick: {
        label: 'Sakit',
        color: '#fcc800',
    },
    permission: {
        label: 'Izin',
        color: '#00bad1',
    },
} satisfies ChartConfig;

export function AttendanceStatusPieChart({
    title = 'Kehadiran',
    description = 'Ringkasan status kehadiran minggu',
    data,
    className,
}: Props) {
    const chartData = [
        { status: 'present', label: 'Hadir', count: data.present, fill: 'var(--color-present)' },
        { status: 'alpha', label: 'Alpha', count: data.alpha, fill: 'var(--color-alpha)' },
        { status: 'sick', label: 'Sakit', count: data.sick, fill: 'var(--color-sick)' },
        { status: 'permission', label: 'Izin', count: data.permission, fill: 'var(--color-permission)' },
    ];

    const total = data.present + data.alpha + data.sick + data.permission;

    return (
        <Card className={className}>
            <CardHeader>
                <CardTitle>{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
            </CardHeader>
            <CardContent>
                {total === 0 ? (
                    <div className="flex h-[240px] items-center justify-center text-sm text-muted-foreground">
                        Belum ada data kehadiran
                    </div>
                ) : (
                    <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[280px]">
                        <PieChart>
                            <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                            <Pie data={chartData} dataKey="count" nameKey="label" innerRadius={60} strokeWidth={4}>
                                {chartData.map((entry) => (
                                    <Cell key={entry.status} fill={entry.fill} />
                                ))}
                            </Pie>
                        </PieChart>
                    </ChartContainer>
                )}
                <div className="mt-2 flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                        <span className="size-2 rounded-full bg-primary" /> Hadir
                    </span>
                    <span className="flex items-center gap-1.5">
                        <span className="size-2 rounded-full bg-red-400" /> Alpha
                    </span>
                    <span className="flex items-center gap-1.5">
                        <span className="size-2 rounded-full bg-yellow-400" /> Sakit
                    </span>
                    <span className="flex items-center gap-1.5">
                        <span className="size-2 rounded-full bg-accent" /> Izin
                    </span>
                </div>
            </CardContent>
        </Card>
    );
}
