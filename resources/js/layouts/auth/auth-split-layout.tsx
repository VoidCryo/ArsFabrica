import { Link } from '@inertiajs/react';
import { CalendarCheck, ClipboardList, Bell } from 'lucide-react';
import AppLogoFull from '@/components/layout/app-logo-full';
import { pageUrls, site } from '@/lib/site';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

const highlights = [
    { icon: ClipboardList, text: 'Daftar ekstrakulikuler favoritmu secara online' },
    { icon: CalendarCheck, text: 'Pantau jadwal latihan dan riwayat kehadiran' },
    { icon: Bell, text: 'Dapatkan notifikasi pendaftaran dan jadwal terbaru' },
];

export default function AuthSplitLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="relative grid min-h-dvh lg:grid-cols-2">
            <div className="relative hidden flex-col justify-between overflow-hidden bg-primary p-10 text-primary-foreground lg:flex">
                <div className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-white/10" />
                <div className="pointer-events-none absolute -bottom-32 -left-20 size-96 rounded-full bg-white/10" />

                <Link href={home()} className="relative z-20 flex items-center">
                    <AppLogoFull className="h-20 w-auto" />
                </Link>

                <div className="relative z-20 max-w-md space-y-6">
                    <h2 className="text-3xl leading-tight font-semibold">
                        {site.tagline}
                    </h2>
                    <ul className="space-y-4">
                        {highlights.map(({ icon: Icon, text }) => (
                            <li key={text} className="flex items-center gap-3 text-primary-foreground/90">
                                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white/15">
                                    <Icon className="size-4" />
                                </span>
                                {text}
                            </li>
                        ))}
                    </ul>
                </div>

                <p className="relative z-20 text-sm text-primary-foreground/70">
                    &copy; {new Date().getFullYear()} {site.name}. Seluruh hak cipta dilindungi.
                </p>
            </div>

            <div className="flex flex-col px-6 py-8 sm:px-10">
                <div className="flex flex-1 items-center justify-center">
                    <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[380px]">
                        <Link
                            href={home()}
                            className="relative z-20 flex items-center justify-center lg:hidden"
                        >
                            <AppLogoFull className="h-20 w-auto" />
                        </Link>
                        <div className="flex flex-col items-start gap-2 text-left sm:items-center sm:text-center">
                            <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
                            <p className="text-sm text-balance text-muted-foreground">
                                {description}
                            </p>
                        </div>
                        {children}
                    </div>
                </div>

                <nav
                    className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs text-muted-foreground"
                    aria-label="Tautan footer"
                >
                    <Link href={pageUrls.home} className="hover:text-foreground">Beranda</Link>
                    <Link href={pageUrls.faq} className="hover:text-foreground">Bantuan</Link>
                    <Link href={pageUrls.privacy} className="hover:text-foreground">Kebijakan Privasi</Link>
                    <Link href={pageUrls.terms} className="hover:text-foreground">Syarat &amp; Ketentuan</Link>
                </nav>
            </div>
        </div>
    );
}
