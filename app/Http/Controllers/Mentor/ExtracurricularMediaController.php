<?php

namespace App\Http\Controllers\Mentor;

use App\Http\Controllers\Controller;
use App\Models\ExtracurricularMedia;
use App\Services\ExtracurricularMedia\ExtracurricularMediaService;
use Illuminate\Http\Request;

class ExtracurricularMediaController extends Controller
{
    public function __construct(protected ExtracurricularMediaService $media) {}

    public function destroy(Request $request, ExtracurricularMedia $media)
    {
        $this->media->ensureOwns($request->user(), $media);

        return $this->runAction(
            fn() => $this->media->delete($media),
            __("Photo deleted."),
            __("Failed to delete photo."),
        );
    }
}
