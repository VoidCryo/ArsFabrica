<?php

namespace App\Http\Controllers\Admins;

use App\Http\Controllers\Controller;
use App\Models\ExtracurricularMedia;
use App\Services\ExtracurricularMedia\ExtracurricularMediaService;

class ExtracurricularMediaController extends Controller
{
    public function __construct(protected ExtracurricularMediaService $media) {}

    public function destroy(ExtracurricularMedia $media)
    {
        return $this->runAction(
            fn() => $this->media->delete($media),
            __("Photo deleted."),
            __("Failed to delete photo."),
        );
    }
}
