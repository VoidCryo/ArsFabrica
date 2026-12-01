import { Link, usePage } from '@inertiajs/react';
import {
    Bell,
    BookOpen,
    CalendarCheck,
    CalendarClock,
    FolderGit2,
    GraduationCap,
    LayoutGrid,
    SportShoe,
    UserCheck,
    Users,
    UserPlus,
} from 'lucide-react';
import AppLogo from '@/components/layout/app-logo';
import { NavFooter } from '@/components/layout/nav-footer';
import { NavMain } from '@/components/layout/nav-main';
import { NavUser } from '@/components/layout/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard, home } from '@/routes';
import { index as mentorsIndex } from '@/routes/admin/mentors';
import { index as studentsIndex } from '@/routes/admin/students';
import { index as extracurricularsIndex } from '@/routes/admin/extracurriculars';
import { index as extracurricularMentorsIndex } from '@/routes/admin/extracurricular-mentors';
import { index as mentorSchedulesIndex } from '@/routes/mentor/schedules';
import { index as mentorRegistrationsIndex } from '@/routes/mentor/registrations';
import { index as mentorMembersIndex } from '@/routes/mentor/members';
import { index as mentorAttendancesIndex } from '@/routes/mentor/attendances';
import { index as mentorExtracurricularIndex } from '@/routes/mentor/extracurricular';
import { index as studentExtracurricularsIndex } from '@/routes/student/extracurriculars';
import { index as studentSchedulesIndex } from '@/routes/student/schedules';
import { index as studentAttendancesIndex } from '@/routes/student/attendances';
import { index as notificationsIndex } from '@/routes/notifications';
import type { NavItem } from '@/types';

const adminNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Kelola Pembimbing',
        href: mentorsIndex(),
        icon: Users,
    },
    {
        title: 'Kelola Siswa',
        href: studentsIndex(),
        icon: GraduationCap,
    },
    {
        title: 'Kelola Ekstrakulikuler',
        href: extracurricularsIndex(),
        icon: SportShoe,
    },
    {
        title: 'Penugasan Pembimbing',
        href: extracurricularMentorsIndex(),
        icon: UserCheck,
    },
];

const mentorNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Jadwal Latihan',
        href: mentorSchedulesIndex(),
        icon: CalendarClock,
    },
    {
        title: 'Penerimaan Anggota',
        href: mentorRegistrationsIndex(),
        icon: UserPlus,
    },
    {
        title: 'Kelola Anggota',
        href: mentorMembersIndex(),
        icon: Users,
    },
    {
        title: 'Presensi',
        href: mentorAttendancesIndex(),
        icon: CalendarCheck,
    },
    {
        title: 'Kelola Ekstrakulikuler',
        href: mentorExtracurricularIndex(),
        icon: SportShoe,
    },
    {
        title: 'Notifikasi',
        href: notificationsIndex(),
        icon: Bell,
    },
];

const studentNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Jadwal Latihan',
        href: studentSchedulesIndex(),
        icon: CalendarClock,
    },
    {
        title: 'Presensi',
        href: studentAttendancesIndex(),
        icon: CalendarCheck,
    },
    {
        title: 'Notifikasi',
        href: notificationsIndex(),
        icon: Bell,
    },
];

const footerNavItems: NavItem[] = [

];

export function AppSidebar() {
    const { auth, unreadNotifications } = usePage().props
    const dashboardItemRole = (role: typeof auth.user.role) => {
        const items =
            role === 'admin' ? adminNavItems : role === 'mentor' ? mentorNavItems : studentNavItems

        return items.map((item) =>
            item.title === 'Notifikasi' ? { ...item, badge: unreadNotifications } : item,
        )
    }

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={home()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={dashboardItemRole(auth.user.role)} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
