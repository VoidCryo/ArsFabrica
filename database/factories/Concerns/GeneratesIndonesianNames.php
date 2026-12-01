<?php

namespace Database\Factories\Concerns;

trait GeneratesIndonesianNames
{
    protected static array $firstNames = [
        'Ahmad', 'Budi', 'Dewi', 'Putri', 'Rizky', 'Siti', 'Dimas', 'Aisyah', 'Fajar', 'Nadia',
        'Rafi', 'Salsabila', 'Bagas', 'Citra', 'Eko', 'Fitri', 'Galih', 'Hana', 'Irfan', 'Jihan',
        'Kevin', 'Laras', 'Muhammad', 'Nabila', 'Oktavia', 'Pandu', 'Qori', 'Raka', 'Syifa', 'Tegar',
        'Umar', 'Vina', 'Wahyu', 'Yoga', 'Zahra', 'Andini', 'Bayu', 'Cahya', 'Dika', 'Elsa',
    ];

    protected static array $lastNames = [
        'Pratama', 'Saputra', 'Wijaya', 'Lestari', 'Nugroho', 'Kusuma', 'Hidayat', 'Santoso', 'Permata', 'Ramadhan',
        'Setiawan', 'Maharani', 'Firmansyah', 'Anggraini', 'Purnama', 'Gunawan', 'Utami', 'Syahputra', 'Rahayu', 'Hakim',
    ];

    protected function indonesianName(): string
    {
        return fake()->randomElement(static::$firstNames) . ' ' . fake()->randomElement(static::$lastNames);
    }
}
