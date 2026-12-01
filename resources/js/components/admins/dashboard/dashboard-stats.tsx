import { StatItem } from '@/components/dashboard/stat-item';
import { ItemGroup } from '@/components/ui/item';
import { ClipboardList, SportShoe, UserCheck, Users } from 'lucide-react';

type Props = {
    total: {
        extracurrilar: number;
        mentor: number;
        student: number;
    };
    totalRegistration: number;
};

export function DashboardStats({ total, totalRegistration }: Props) {
    return (
        <ItemGroup className="flex flex-wrap gap-4">
            <StatItem
                icon={SportShoe}
                title="Ekstrakulikuler"
                description="Jumlah ekstrakulikuler"
                value={total.extracurrilar}
            />
            <StatItem
                icon={UserCheck}
                title="Pembimbing"
                description="Jumlah pembimbing"
                value={total.mentor}
            />
            <StatItem
                icon={Users}
                title="Siswa"
                description="Jumlah siswa"
                value={total.student}
            />
            <StatItem
                icon={ClipboardList}
                title="Pendaftaran"
                description="Total semua status"
                value={totalRegistration}
            />
        </ItemGroup>
    );
}
