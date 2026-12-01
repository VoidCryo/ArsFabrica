import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowRight, SportShoe } from 'lucide-react';
import { ExtracurricularCard, type PublicExtracurricular } from '@/components/extracurricular-card';
import AppLogoIcon from '@/components/layout/app-logo-icon';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Empty, EmptyDescription, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import { coverUrl, extracurricularsUrl } from '@/lib/extracurricular';
import { pageUrls } from '@/lib/site';
import { cn } from '@/lib/utils';
import { dashboard, login, register } from '@/routes';

type Props = {
    extracurriculars: PublicExtracurricular[];
    stats?: { extracurriculars: number; members: number };
};

const steps = [
    { title: 'Pilih yang kamu minati', text: 'Telusuri daftar ekstrakulikuler, lihat foto, jadwal, dan pembinanya.' },
    { title: 'Kirim pendaftaran', text: 'Masuk dengan akun siswa lalu daftar. Pembimbing akan meninjau pendaftaranmu.' },
    { title: 'Ikuti latihan', text: 'Pantau jadwal latihan dan riwayat kehadiranmu langsung dari dashboard.' },
];

export default function Welcome({ extracurriculars, stats }: Props) {
    const { auth } = usePage().props;
    const covers = extracurriculars.flatMap((item) => {
        const url = coverUrl(item);

        return url ? [{ id: item.id, name: item.name, url }] : [];
    });
    const collage = covers.slice(0, 3);

    return (
        <>
            <Head title="Beranda" />

            <section className="mx-4 mt-6 overflow-hidden rounded-3xl border bg-gradient-to-br from-secondary/80 via-secondary/30 to-background">
                <div className="grid items-center gap-10 px-6 py-12 sm:px-12 sm:py-16 lg:grid-cols-[1.1fr_0.9fr]">
                    <div className="space-y-6">
                        <Badge variant="secondary">Ekstrakulikuler Sekolah</Badge>
                        <h1 className="max-w-xl text-4xl font-bold tracking-tight sm:text-5xl">
                            Temukan ekstrakulikuler yang cocok untukmu
                        </h1>
                        <p className="max-w-lg text-lg text-muted-foreground">
                            Lihat pilihan yang tersedia, daftar dengan mudah, dan pantau jadwal serta kehadiranmu
                            dalam satu tempat.
                        </p>

                        <div className="flex flex-wrap gap-3">
                            <Button asChild size="lg">
                                <Link href={extracurricularsUrl}>
                                    Lihat Ekstrakulikuler
                                    <ArrowRight />
                                </Link>
                            </Button>
                            {auth.user ? (
                                <Button asChild size="lg" variant="outline">
                                    <Link href={dashboard()}>Ke Dashboard</Link>
                                </Button>
                            ) : (
                                <Button asChild size="lg" variant="outline">
                                    <Link href={login()}>Masuk untuk Mendaftar</Link>
                                </Button>
                            )}
                        </div>

                        {stats && (stats.extracurriculars > 0 || stats.members > 0) && (
                            <dl className="flex gap-8 border-t pt-6">
                                <div>
                                    <dt className="text-sm text-muted-foreground">Ekstrakulikuler</dt>
                                    <dd className="text-2xl font-semibold tabular-nums">{stats.extracurriculars}</dd>
                                </div>
                                <div>
                                    <dt className="text-sm text-muted-foreground">Anggota aktif</dt>
                                    <dd className="text-2xl font-semibold tabular-nums">{stats.members}</dd>
                                </div>
                            </dl>
                        )}
                    </div>

                    <div className="hidden lg:block" aria-hidden={collage.length === 0}>
                        {collage.length > 0 ? (
                            <div className="grid grid-cols-6 grid-rows-6 gap-3">
                                {collage.map((photo, index) => (
                                    <Link
                                        key={photo.id}
                                        href={`${extracurricularsUrl}/${photo.id}`}
                                        className={cn(
                                            'group relative overflow-hidden rounded-2xl border bg-muted shadow-sm',
                                            index === 0 && 'col-span-4 row-span-4',
                                            index === 1 && 'col-span-2 col-start-5 row-span-3 row-start-2',
                                            index === 2 && 'col-span-3 col-start-2 row-span-2 row-start-5',
                                        )}
                                    >
                                        <img
                                            src={photo.url}
                                            alt={photo.name}
                                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3 text-sm font-medium text-white">
                                            {photo.name}
                                        </span>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <div className="flex aspect-square items-center justify-center rounded-3xl bg-secondary/60">
                                <AppLogoIcon className="size-40 opacity-80" />
                            </div>
                        )}
                    </div>
                </div>
            </section>

            <section className="space-y-6 px-4 py-14">
                <div className="space-y-1">
                    <h2 className="text-2xl font-semibold tracking-tight">Cara bergabung</h2>
                    <p className="text-muted-foreground">Tiga langkah singkat untuk memulai.</p>
                </div>
                <ol className="grid gap-4 md:grid-cols-3">
                    {steps.map((step, index) => (
                        <li key={step.title} className="flex gap-4 rounded-2xl border bg-card p-5">
                            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground">
                                {index + 1}
                            </span>
                            <div className="space-y-1">
                                <h3 className="font-medium">{step.title}</h3>
                                <p className="text-sm text-muted-foreground">{step.text}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="space-y-6 px-4 pb-14">
                <div className="flex items-end justify-between gap-4">
                    <div className="space-y-1">
                        <h2 className="text-2xl font-semibold tracking-tight">Ekstrakulikuler terbaru</h2>
                        <p className="text-muted-foreground">Pilih salah satu untuk melihat foto dan detailnya.</p>
                    </div>
                    {extracurriculars.length > 0 && (
                        <Button asChild variant="ghost" size="sm">
                            <Link href={extracurricularsUrl}>
                                Lihat semua
                                <ArrowRight />
                            </Link>
                        </Button>
                    )}
                </div>

                {extracurriculars.length === 0 ? (
                    <Empty className="rounded-xl border py-12">
                        <EmptyMedia variant="icon">
                            <SportShoe />
                        </EmptyMedia>
                        <EmptyTitle>Belum ada ekstrakulikuler</EmptyTitle>
                        <EmptyDescription>Ekstrakulikuler yang tersedia akan muncul di sini</EmptyDescription>
                    </Empty>
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {extracurriculars.map((item) => (
                            <ExtracurricularCard key={item.id} item={item} />
                        ))}
                    </div>
                )}
            </section>

            {!auth.user && (
                <section className="mx-4 mb-4 rounded-3xl bg-primary px-6 py-12 text-center text-primary-foreground sm:px-12">
                    <h2 className="text-2xl font-semibold tracking-tight">Belum punya akun?</h2>
                    <p className="mx-auto mt-2 max-w-lg text-primary-foreground/80">
                        Buat akun siswa dalam hitungan menit dan mulai daftar ke ekstrakulikuler favoritmu.
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                        <Button asChild size="lg" variant="secondary">
                            <Link href={register()}>Buat Akun</Link>
                        </Button>
                        <Button
                            asChild
                            size="lg"
                            variant="ghost"
                            className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                        >
                            <Link href={pageUrls.about}>Pelajari lebih lanjut</Link>
                        </Button>
                    </div>
                </section>
            )}
        </>
    );
}
