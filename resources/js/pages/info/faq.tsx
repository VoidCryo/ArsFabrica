import { Head, Link } from '@inertiajs/react';
import { ChevronDown } from 'lucide-react';
import { InfoContainer, PageHero } from '@/components/info/page-hero';
import { Button } from '@/components/ui/button';
import { pageUrls } from '@/lib/site';

const faqs = [
    {
        q: 'Bagaimana cara mendaftar ke ekstrakulikuler?',
        a: 'Buat akun siswa, lengkapi profilmu, lalu buka halaman Ekstrakulikuler dan pilih kegiatan yang kamu minati. Tekan tombol daftar, lalu tunggu persetujuan dari pembimbing.',
    },
    {
        q: 'Berapa lama pendaftaran saya diproses?',
        a: 'Waktu proses bergantung pada pembimbing masing-masing ekstrakulikuler. Kamu akan menerima notifikasi begitu pendaftaranmu diterima atau ditolak.',
    },
    {
        q: 'Bisakah saya mendaftar ke lebih dari satu ekstrakulikuler?',
        a: 'Kebijakan jumlah ekstrakulikuler mengikuti aturan sekolah. Kamu dapat melihat status setiap pendaftaranmu di halaman Ekstrakulikuler setelah masuk.',
    },
    {
        q: 'Di mana saya bisa melihat jadwal latihan?',
        a: 'Setelah pendaftaranmu diterima, buka menu Jadwal Latihan di dashboard untuk melihat hari, jam, dan lokasi latihan.',
    },
    {
        q: 'Bagaimana kehadiran saya dicatat?',
        a: 'Pembimbing mencatat presensi pada setiap pertemuan. Riwayat kehadiranmu bisa dilihat kapan saja di menu Presensi.',
    },
    {
        q: 'Saya lupa kata sandi, apa yang harus dilakukan?',
        a: 'Pada halaman masuk, pilih "Lupa kata sandi?" lalu masukkan emailmu. Kami akan mengirimkan tautan untuk mengatur ulang kata sandi.',
    },
    {
        q: 'Bagaimana cara mengubah foto profil atau data diri?',
        a: 'Buka menu Pengaturan dari profil di pojok kiri bawah (atau kanan atas), lalu pilih Profil untuk memperbarui foto, nama, nomor telepon, kelas, dan jurusan.',
    },
    {
        q: 'Akun pembimbing dibuat bagaimana?',
        a: 'Akun pembimbing dibuat oleh admin sekolah. Hubungi admin jika kamu belum memiliki akun pembimbing.',
    },
];

export default function Faq() {
    return (
        <>
            <Head title="Pertanyaan Umum" />

            <PageHero
                badge="Bantuan"
                title="Pertanyaan yang sering diajukan"
                description="Temukan jawaban cepat seputar pendaftaran, jadwal, presensi, dan akunmu."
            />

            <InfoContainer>
                <div className="mx-auto max-w-3xl divide-y rounded-xl border bg-card">
                    {faqs.map((item) => (
                        <details key={item.q} className="group px-5 py-4 [&_summary::-webkit-details-marker]:hidden">
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                                {item.q}
                                <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
                            </summary>
                            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
                        </details>
                    ))}
                </div>

                <div className="mx-auto max-w-3xl rounded-xl border bg-muted/40 p-6 text-center">
                    <h2 className="text-lg font-semibold">Belum menemukan jawabannya?</h2>
                    <p className="mt-1 text-sm text-muted-foreground">Tim kami siap membantu kamu.</p>
                    <Button asChild className="mt-4">
                        <Link href={pageUrls.contact}>Hubungi Kami</Link>
                    </Button>
                </div>
            </InfoContainer>
        </>
    );
}
