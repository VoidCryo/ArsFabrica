import { Link } from '@inertiajs/react';
import { Mail, MapPin, Phone } from 'lucide-react';
import AppLogoIcon from '@/components/layout/app-logo-icon';
import { extracurricularsUrl } from '@/lib/extracurricular';
import { pageUrls, site } from '@/lib/site';

type Props = {
    variant?: 'full' | 'compact';
};

const year = new Date().getFullYear();

const linkClass =
    'text-sm text-muted-foreground transition-colors hover:text-foreground';

export function AppFooter({ variant = 'full' }: Props) {
    if (variant === 'compact') {
        return (
            <footer className="mt-auto border-t px-4 py-4">
                <div className="flex flex-col items-center justify-between gap-2 text-xs text-muted-foreground sm:flex-row">
                    <p>
                        &copy; {year} {site.name}. Seluruh hak cipta dilindungi.
                    </p>
                    <nav className="flex items-center gap-4" aria-label="Tautan footer">
                        <Link href={pageUrls.faq} className="hover:text-foreground">
                            Bantuan
                        </Link>
                        <Link href={pageUrls.privacy} className="hover:text-foreground">
                            Kebijakan Privasi
                        </Link>
                        <Link href={pageUrls.terms} className="hover:text-foreground">
                            Syarat &amp; Ketentuan
                        </Link>
                    </nav>
                </div>
            </footer>
        );
    }

    return (
        <footer className="mt-16 border-t bg-muted/40">
            <div className="mx-auto w-full px-4 py-12 md:max-w-7xl">
                <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
                    <div className="space-y-4 lg:col-span-2">
                        <Link href={pageUrls.home} className="inline-flex items-center gap-2.5">
                            <AppLogoIcon className="size-9" />
                            <span className="text-lg font-semibold">{site.name}</span>
                        </Link>
                        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                            {site.description} Dirancang untuk memudahkan siswa,
                            pembimbing, dan admin sekolah dalam mengelola kegiatan
                            ekstrakulikuler.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-sm font-semibold">Jelajahi</h3>
                        <ul className="space-y-2.5">
                            <li>
                                <Link href={pageUrls.home} className={linkClass}>
                                    Beranda
                                </Link>
                            </li>
                            <li>
                                <Link href={extracurricularsUrl} className={linkClass}>
                                    Ekstrakulikuler
                                </Link>
                            </li>
                            <li>
                                <Link href={pageUrls.about} className={linkClass}>
                                    Tentang Kami
                                </Link>
                            </li>
                            <li>
                                <Link href={pageUrls.faq} className={linkClass}>
                                    Pertanyaan Umum
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-sm font-semibold">Hubungi Kami</h3>
                        <ul className="space-y-2.5 text-sm text-muted-foreground">
                            <li className="flex items-start gap-2">
                                <Mail className="mt-0.5 size-4 shrink-0" />
                                <span>{site.contact.email}</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <Phone className="mt-0.5 size-4 shrink-0" />
                                <span>{site.contact.phone}</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <MapPin className="mt-0.5 size-4 shrink-0" />
                                <span>{site.contact.address}</span>
                            </li>
                        </ul>
                        <Link href={pageUrls.contact} className="inline-block text-sm font-medium text-primary hover:underline">
                            Lihat halaman kontak
                        </Link>
                    </div>
                </div>

                <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t pt-6 text-sm text-muted-foreground sm:flex-row">
                    <p>
                        &copy; {year} {site.name}. Seluruh hak cipta dilindungi.
                    </p>
                    <nav className="flex items-center gap-5" aria-label="Tautan legal">
                        <Link href={pageUrls.privacy} className="hover:text-foreground">
                            Kebijakan Privasi
                        </Link>
                        <Link href={pageUrls.terms} className="hover:text-foreground">
                            Syarat &amp; Ketentuan
                        </Link>
                    </nav>
                </div>
            </div>
        </footer>
    );
}
