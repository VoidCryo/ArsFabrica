import { Head, Link, usePage } from '@inertiajs/react';
import {
    Bell,
    CalendarCheck,
    CalendarClock,
    ClipboardCheck,
    GraduationCap,
    ShieldCheck,
    UserCheck,
    UserPlus,
} from 'lucide-react';
import { InfoContainer, PageHero } from '@/components/info/page-hero';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { extracurricularsUrl } from '@/lib/extracurricular';
import { pageUrls, site } from '@/lib/site';
import { register } from '@/routes';

const features = [
    {
        icon: UserPlus,
        title: 'Pendaftaran Online',
        text: 'Siswa dapat mendaftar ke ekstrakulikuler favorit tanpa antre dan memantau status persetujuannya.',
    },
    {
        icon: CalendarClock,
        title: 'Jadwal Latihan',
        text: 'Pembimbing mengatur jadwal latihan, siswa langsung melihatnya lengkap dengan hari dan jam.',
    },
    {
        icon: CalendarCheck,
        title: 'Presensi Digital',
        text: 'Kehadiran dicatat per pertemuan sehingga riwayatnya rapi dan mudah ditinjau kapan saja.',
    },
    {
        icon: Bell,
        title: 'Notifikasi',
        text: 'Kabar pendaftaran dan jadwal baru langsung sampai, tidak ada lagi informasi yang terlewat.',
    },
];

const roles = [
    {
        icon: GraduationCap,
        title: 'Siswa',
        points: ['Menjelajahi dan mendaftar ekstrakulikuler', 'Melihat jadwal latihan', 'Memantau riwayat kehadiran'],
    },
    {
        icon: UserCheck,
        title: 'Pembimbing',
        points: ['Menerima atau menolak pendaftaran', 'Mengelola anggota dan jadwal', 'Mencatat presensi tiap latihan'],
    },
    {
        icon: ShieldCheck,
        title: 'Admin',
        points: ['Mengelola akun siswa dan pembimbing', 'Mengatur daftar ekstrakulikuler', 'Memantau statistik secara menyeluruh'],
    },
];

const steps = [
    { title: 'Buat akun', text: 'Daftar dan lengkapi profilmu sebagai siswa.' },
    { title: 'Pilih ekstrakulikuler', text: 'Lihat foto dan detailnya, lalu kirim pendaftaran.' },
    { title: 'Tunggu persetujuan', text: 'Pembimbing meninjau dan mengabari lewat notifikasi.' },
    { title: 'Mulai berlatih', text: 'Ikuti jadwal dan pastikan kehadiranmu tercatat.' },
];

export default function About() {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Tentang Kami" />

            <PageHero
                badge="Tentang Kami"
                title={`Mengenal ${site.name}`}
                description={`${site.name} membantu sekolah mengelola kegiatan ekstrakulikuler secara lebih rapi, transparan, dan mudah diakses oleh semua pihak.`}
            />

            <InfoContainer>
                <section className="space-y-6">
                    <div className="space-y-1">
                        <h2 className="text-2xl font-semibold tracking-tight">Yang Kami Tawarkan</h2>
                        <p className="text-muted-foreground">Semua kebutuhan ekstrakulikuler dalam satu aplikasi.</p>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                        {features.map(({ icon: Icon, title, text }) => (
                            <Card key={title}>
                                <CardHeader>
                                    <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                                        <Icon className="size-5" />
                                    </div>
                                    <CardTitle>{title}</CardTitle>
                                    <CardDescription>{text}</CardDescription>
                                </CardHeader>
                            </Card>
                        ))}
                    </div>
                </section>

                <section className="space-y-6">
                    <h2 className="text-2xl font-semibold tracking-tight">Untuk Siapa?</h2>
                    <div className="grid gap-4 md:grid-cols-3">
                        {roles.map(({ icon: Icon, title, points }) => (
                            <Card key={title}>
                                <CardHeader>
                                    <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                                        <Icon className="size-5" />
                                    </div>
                                    <CardTitle>{title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <ul className="space-y-2 text-sm text-muted-foreground">
                                        {points.map((point) => (
                                            <li key={point} className="flex gap-2">
                                                <ClipboardCheck className="mt-0.5 size-4 shrink-0 text-primary" />
                                                <span>{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </section>

                <section className="space-y-6">
                    <h2 className="text-2xl font-semibold tracking-tight">Cara Kerjanya</h2>
                    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {steps.map((step, index) => (
                            <li key={step.title} className="rounded-xl border bg-card p-5">
                                <span className="mb-3 flex size-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                                    {index + 1}
                                </span>
                                <h3 className="font-medium">{step.title}</h3>
                                <p className="mt-1 text-sm text-muted-foreground">{step.text}</p>
                            </li>
                        ))}
                    </ol>
                </section>

                <section className="rounded-2xl bg-primary px-6 py-10 text-center text-primary-foreground sm:px-10">
                    <h2 className="text-2xl font-semibold tracking-tight">Siap bergabung?</h2>
                    <p className="mx-auto mt-2 max-w-xl text-primary-foreground/80">
                        Temukan ekstrakulikuler yang sesuai dengan minat dan bakatmu sekarang.
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                        <Button asChild variant="secondary" size="lg">
                            <Link href={extracurricularsUrl}>Lihat Ekstrakulikuler</Link>
                        </Button>
                        {!auth.user && (
                            <Button asChild size="lg" variant="outline" className="bg-transparent text-primary-foreground hover:bg-primary-foreground/10">
                                <Link href={register()}>Buat Akun</Link>
                            </Button>
                        )}
                        <Button asChild size="lg" variant="ghost" className="text-primary-foreground hover:bg-primary-foreground/10">
                            <Link href={pageUrls.faq}>Baca FAQ</Link>
                        </Button>
                    </div>
                </section>
            </InfoContainer>
        </>
    );
}
