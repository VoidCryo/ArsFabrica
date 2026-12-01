<?php

namespace Database\Factories;

use App\Models\Extracurricular;
use App\Models\ExtracurricularMedia;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use RuntimeException;

class ExtracurricularMediaFactory extends Factory
{
    public const FALLBACK_COUNT = 8;

    public const DIRECTORY = 'extracurriculars';

    public function definition(): array
    {
        return [
            'extracurricular_id' => Extracurricular::factory(),
            'image' => static::dummyImage(),
        ];
    }

    /**
     * Salin salah satu gambar dari database/seeders/images ke storage publik.
     */
    public static function dummyImage(): string
    {
        Storage::disk('public')->makeDirectory(self::DIRECTORY);

        $source = database_path('seeders/images/dummy-' . fake()->numberBetween(1, self::FALLBACK_COUNT) . '.jpg');

        if (!is_file($source)) {
            throw new RuntimeException("Gambar seeder tidak ditemukan: {$source}");
        }

        $path = self::DIRECTORY . '/' . Str::uuid() . '.jpg';

        Storage::disk('public')->put($path, file_get_contents($source));

        return $path;
    }
}
