import { Head } from '@inertiajs/react';
import { InfoContainer, LegalSection, PageHero } from '@/components/info/page-hero';
import { site } from '@/lib/site';

export default function Privacy() {
    return (
        <>
            <Head title="Kebijakan Privasi" />

            <PageHero
                badge="Legal"
                title="Kebijakan Privasi"
                description={`Penjelasan singkat tentang bagaimana ${site.name} mengelola data pribadimu.`}
            />

            <InfoContainer>
                <div className="mx-auto max-w-3xl space-y-8">
                    <LegalSection title="1. Data yang kami kumpulkan">
                        <p>
                            Kami mengumpulkan data yang kamu berikan saat membuat akun dan melengkapi profil, yaitu
                            nama pengguna, alamat email, nama lengkap, nomor telepon, tanggal lahir, kelas, jurusan,
                            bio, dan foto profil. Kami juga mencatat data aktivitas seperti pendaftaran
                            ekstrakulikuler dan riwayat presensi.
                        </p>
                    </LegalSection>
                    <LegalSection title="2. Penggunaan data">
                        <p>
                            Data digunakan untuk menjalankan fitur aplikasi: memproses pendaftaran, menampilkan
                            jadwal, mencatat kehadiran, mengirim notifikasi, dan membantu sekolah memantau kegiatan
                            ekstrakulikuler.
                        </p>
                    </LegalSection>
                    <LegalSection title="3. Siapa yang dapat melihat datamu">
                        <p>
                            Data profil dan pendaftaranmu dapat dilihat oleh admin sekolah serta pembimbing
                            ekstrakulikuler yang kamu ikuti. Kami tidak menjual atau membagikan datamu kepada pihak
                            ketiga di luar kebutuhan operasional sekolah.
                        </p>
                    </LegalSection>
                    <LegalSection title="4. Keamanan">
                        <p>
                            Kata sandi disimpan dalam bentuk terenkripsi. Tetap jaga kerahasiaan kata sandimu dan
                            keluar dari akun ketika menggunakan perangkat bersama.
                        </p>
                    </LegalSection>
                    <LegalSection title="5. Hak kamu">
                        <p>
                            Kamu dapat memperbarui data profil kapan saja melalui menu Pengaturan, dan dapat
                            menghapus akunmu di halaman Pengaturan Akun. Untuk permintaan lain terkait datamu,
                            silakan hubungi admin sekolah.
                        </p>
                    </LegalSection>
                    <LegalSection title="6. Perubahan kebijakan">
                        <p>
                            Kebijakan ini dapat diperbarui sewaktu-waktu. Perubahan akan ditampilkan pada halaman
                            ini.
                        </p>
                    </LegalSection>
                </div>
            </InfoContainer>
        </>
    );
}
