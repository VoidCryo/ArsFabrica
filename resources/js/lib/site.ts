/**
 * Konfigurasi umum situs. Ubah data kontak di bawah sesuai data sekolah.
 */
export const site = {
    name: 'Ars Fabrica',
    tagline: 'Platform manajemen ekstrakulikuler sekolah',
    description:
        'Daftar ekstrakulikuler, pantau jadwal latihan, dan catat kehadiran dalam satu tempat.',
    contact: {
        email: 'ekskul@sekolah.sch.id',
        phone: '(021) 0000-0000',
        address: 'Alamat sekolah, Kota, Provinsi',
        hours: 'Senin - Jumat, 07.00 - 15.05 WIB',
    },
};

export const pageUrls = {
    home: '/',
    about: '/tentang',
    faq: '/faq',
    contact: '/kontak',
    privacy: '/kebijakan-privasi',
    terms: '/syarat-ketentuan',
} as const;
