<?php

namespace Database\Factories;

use App\Models\Extracurricular;
use Illuminate\Database\Eloquent\Factories\Factory;

class ExtracurricularFactory extends Factory
{
    public static array $catalog = [
        'Pramuka' => 'Membentuk karakter disiplin, mandiri, dan peduli lingkungan lewat kegiatan kepanduan dan perkemahan.',
        'Paskibra' => 'Melatih baris-berbaris dan kepemimpinan, serta bertugas sebagai pengibar bendera pada upacara sekolah.',
            'Palang Merah Remaja (PMR)' => 'Belajar pertolongan pertama, kesehatan remaja, dan aksi kemanusiaan di lingkungan sekolah.',
        'Basket' => 'Latihan teknik dasar, strategi tim, dan persiapan turnamen antar sekolah.',
        'Futsal' => 'Latihan fisik dan permainan tim untuk mengikuti kompetisi futsal antar sekolah.',
        'Voli' => 'Mengasah servis, passing, dan smash dalam latihan rutin dan pertandingan persahabatan.',
        'Bulu Tangkis' => 'Latihan teknik pukulan, footwork, dan permainan ganda maupun tunggal.',
        'Karate' => 'Beladiri dengan penekanan pada disiplin, kontrol diri, dan persiapan ujian kenaikan sabuk.',
        'Pencak Silat' => 'Seni beladiri tradisional Indonesia yang melatih jurus, ketangkasan, dan sportivitas.',
        'Taekwondo' => 'Latihan tendangan, poomsae, dan kyorugi untuk kejuaraan tingkat pelajar.',
        'English Club' => 'Berlatih percakapan, debat, dan public speaking dalam bahasa Inggris.',
        'Robotik' => 'Merakit dan memprogram robot sederhana untuk kompetisi robotika pelajar.',
        'Karya Ilmiah Remaja (KIR)' => 'Mengembangkan kemampuan meneliti dan menulis karya ilmiah untuk lomba sains.',
        'Paduan Suara' => 'Latihan vokal, harmonisasi, dan penampilan pada acara sekolah.',
        'Seni Tari' => 'Mempelajari tari tradisional dan modern untuk pentas seni sekolah.',
        'Teater' => 'Latihan olah vokal, olah tubuh, dan akting untuk pementasan drama.',
        'Fotografi' => 'Belajar komposisi, pencahayaan, dan editing foto untuk dokumentasi kegiatan sekolah.',
        'Jurnalistik' => 'Menulis berita, mengelola mading, dan meliput kegiatan sekolah.',
        'Pecinta Alam' => 'Kegiatan mendaki, navigasi, dan pelestarian lingkungan.',
        'Rohis' => 'Kajian keislaman, kegiatan sosial, dan peringatan hari besar keagamaan.',
    ];

    public function definition(): array
    {
        $name = fake()->unique()->randomElement(array_keys(static::$catalog));

        return [
            'name' => $name,
            'description' => static::$catalog[$name],
            'schedule_info' => fake()->randomElement(['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']) . ', 15.00 - 17.00 WIB',
        ];
    }
}
