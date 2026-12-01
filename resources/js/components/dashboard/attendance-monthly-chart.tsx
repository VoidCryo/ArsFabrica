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
import { Bar, BarChart, CartesianGrid, LabelList, XAxis, YAxis } from 'recharts';

type MonthlyAttendance = {
    month: string;
    total: number;
};

type Props = {
    title?: string;
    description?: string;
    data: MonthlyAttendance[];
    className?: string;
};

const chartConfig = {
    total: {
        label: 'Kehadiran',
        color: '#7367f0',
    },
} satisfies ChartConfig;

export function AttendanceMonthlyChart({
    title = 'Kehadiran per Bulan',
    description = 'Total kehadiran tercatat 6 bulan terakhir',
    data,
    className,
}: Props) {
    return (
        <Card className={className}>
            <CardHeader>
                <CardTitle>{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="max-h-[280px] w-full">
                    <BarChart data={data} margin={{ top: 20 }}>
                        <CartesianGrid vertical={false} />
                        <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
                        <YAxis allowDecimals={false} tickLine={false} axisLine={false} width={28} />
                        <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                        <Bar dataKey="total" fill="var(--color-total)" radius={[6, 6, 0, 0]}>
                            <LabelList dataKey="total" position="top" className="fill-foreground" fontSize={12} />
                        </Bar>
                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>
    );
}
