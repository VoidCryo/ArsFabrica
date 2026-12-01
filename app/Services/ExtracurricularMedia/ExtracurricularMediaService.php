<?php

namespace App\Services\ExtracurricularMedia;

use App\Models\ExtracurricularMedia;
use App\Models\User;
use App\Repositories\Contracts\ExtracurricularMediaRepositoryInterface;
use App\Services\ExtracurricularMentor\ExtracurricularMentorService;
use App\Utils\SaveImage;

class ExtracurricularMediaService
{
    public function __construct(
        protected ExtracurricularMediaRepositoryInterface $media,
        protected ExtracurricularMentorService $mentorService,
    ) {}

    public function ensureOwns(User $mentor, ExtracurricularMedia $media): void
    {
        if (
            $media->extracurricular_id !==
            $this->mentorService->extracurricularIdOrFail($mentor)
        ) {
            abort(403);
        }
    }

    public function delete(ExtracurricularMedia $media): bool
    {
        SaveImage::delete($media->image);

        return $this->media->delete($media->id);
    }
}
