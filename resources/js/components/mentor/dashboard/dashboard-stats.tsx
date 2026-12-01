import { StatItem } from '@/components/dashboard/stat-item';
import { ItemGroup } from '@/components/ui/item';
import { ClipboardList, Users } from 'lucide-react';

type Props = {
    total: {
        student: number;
        pendingRegistration: number;
    };
};

export function DashboardStats({ total }: Props) {
    return (
        <ItemGroup className="flex flex-wrap gap-4">
            <StatItem
                icon={Users}
                title="Siswa"
                description="Siswa aktif dibimbing"
                value={total.student}
            />
            <StatItem
                icon={ClipboardList}
                title="Pendaftaran Menunggu"
                description="Menunggu persetujuan"
                value={total.pendingRegistration}
            />
        </ItemGroup>
    );
}
