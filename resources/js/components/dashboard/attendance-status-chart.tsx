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
import {
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    XAxis,
    YAxis,
} from 'recharts';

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
        color: '#fcc800',
    },
    sick: {
        label: 'Sakit',
        color: '#ff6467',
    },
    permission: {
        label: 'Izin',
        color: '#00bad1',
    },
} satisfies ChartConfig;

export function AttendanceStatusChart({
    title = 'Kehadiran',
    description = 'Ringkasan status kehadiran',
    data,
    className,
}: Props) {
    const chartData = [
        { status: 'present', label: 'Hadir', count: data.present, fill: 'var(--color-present)' },
        { status: 'alpha', label: 'Alpha', count: data.alpha, fill: 'var(--color-alpha)' },
        { status: 'sick', label: 'Sakit', count: data.sick, fill: 'var(--color-sick)' },
        { status: 'permission', label: 'Izin', count: data.permission, fill: 'var(--color-permission)' },
    ];

    return (
        <Card className={className}>
            <CardHeader>
                <CardTitle>{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="max-h-[280px] w-full">
                    <BarChart data={chartData}>
                        <CartesianGrid vertical={false} />
                        <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} />
                        <YAxis allowDecimals={false} tickLine={false} axisLine={false} width={28} />
                        <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                        <Bar dataKey="count" radius={4}>
                            {chartData.map((entry) => (
                                <Cell key={entry.status} fill={entry.fill} />
                            ))}
                        </Bar>
                    </BarChart>
                </ChartContainer>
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
