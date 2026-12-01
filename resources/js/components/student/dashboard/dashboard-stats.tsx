import { StatItem } from '@/components/dashboard/stat-item';
import { ItemGroup } from '@/components/ui/item';
import { CheckCircle2, Clock, SportShoe, XCircle } from 'lucide-react';

type Props = {
    registrationStatus: {
        pending: number;
        rejected: number;
        accepted: number;
    };
};

export function DashboardStats({ registrationStatus }: Props) {
    return (
        <ItemGroup className="flex flex-wrap gap-4">
            <StatItem
                icon={SportShoe}
                title="Total Pendaftaran"
                description="Semua status"
                value={registrationStatus.pending + registrationStatus.rejected + registrationStatus.accepted}
            />
            <StatItem
                icon={CheckCircle2}
                title="Diterima"
                description="Ekstrakulikuler aktif"
                value={registrationStatus.accepted}
            />
            <StatItem
                icon={Clock}
                title="Menunggu"
                description="Menunggu persetujuan"
                value={registrationStatus.pending}
            />
            <StatItem
                icon={XCircle}
                title="Ditolak"
                description="Pendaftaran ditolak"
                value={registrationStatus.rejected}
            />
        </ItemGroup>
    );
}
