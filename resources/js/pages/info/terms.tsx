import { Head } from '@inertiajs/react';
import { InfoContainer, LegalSection, PageHero } from '@/components/info/page-hero';
import { site } from '@/lib/site';

export default function Terms() {
    return (
        <>
            <Head title="Syarat & Ketentuan" />

            <PageHero
                badge="Legal"
                title="Syarat & Ketentuan"
                description={`Aturan penggunaan ${site.name} yang perlu dipahami setiap pengguna.`}
            />

            <InfoContainer>
                <div className="mx-auto max-w-3xl space-y-8">
                    <LegalSection title="1. Penerimaan ketentuan">
                        <p>
                            Dengan membuat akun dan menggunakan {site.name}, kamu menyetujui syarat dan ketentuan
                            ini. Jika tidak setuju, mohon untuk tidak menggunakan layanan.
                        </p>
                    </LegalSection>
                    <LegalSection title="2. Akun pengguna">
                        <p>
                            Kamu bertanggung jawab atas keamanan akun dan seluruh aktivitas di dalamnya. Gunakan data
                            yang benar dan terbaru saat mengisi profil.
                        </p>
                    </LegalSection>
                    <LegalSection title="3. Pendaftaran ekstrakulikuler">
                        <p>
                            Pendaftaran bersifat permohonan dan baru berlaku setelah disetujui oleh pembimbing.
                            Keputusan penerimaan mengikuti kebijakan masing-masing ekstrakulikuler dan sekolah.
                        </p>
                    </LegalSection>
                    <LegalSection title="4. Penggunaan yang wajar">
                        <p>
                            Dilarang menyalahgunakan aplikasi, mencoba mengakses data pengguna lain tanpa izin,
                            mengunggah konten yang melanggar hukum atau norma kesopanan, maupun mengganggu kinerja
                            sistem.
                        </p>
                    </LegalSection>
                    <LegalSection title="5. Konten pengguna">
                        <p>
                            Foto dan teks yang kamu unggah menjadi tanggung jawabmu. Pihak sekolah berhak menghapus
                            konten yang dianggap tidak pantas.
                        </p>
                    </LegalSection>
                    <LegalSection title="6. Perubahan layanan">
                        <p>
                            Kami dapat mengubah fitur atau ketentuan ini sewaktu-waktu demi peningkatan layanan.
                            Penggunaan yang berlanjut berarti kamu menerima perubahan tersebut.
                        </p>
                    </LegalSection>
                </div>
            </InfoContainer>
        </>
    );
}
