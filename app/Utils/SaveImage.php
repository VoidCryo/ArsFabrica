<?php

namespace App\Utils;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

class SaveImage
{
    public function __construct() {}

    public static function upload(
        UploadedFile $file,
        string $path,
        string $disk = "public",
    ): string {
        return $file->store($path, $disk);
    }

    public static function update(
        ?UploadedFile $newFile,
        ?string $oldPath,
        string $path,
        string $disk = "public",
    ): ?string {
        if (!$newFile) {
            return $oldPath;
        }

        self::delete($oldPath, $disk);

        return self::upload($newFile, $path, $disk);
    }

    public static function delete(
        ?string $filePath,
        string $disk = "public",
    ): bool {
        if ($filePath && Storage::disk($disk)->exists($filePath)) {
            return Storage::disk($disk)->delete($filePath);
        }

        return false;
    }
}
