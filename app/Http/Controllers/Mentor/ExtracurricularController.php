<?php

namespace App\Http\Controllers\Mentor;

use App\Data\ExtracurricularInfoData;
use App\Http\Controllers\Controller;
use App\Http\Requests\Mentor\ExtracurricularUpdateRequest;
use App\Services\Extracurricular\ExtracurricularService;
use App\Services\ExtracurricularMentor\ExtracurricularMentorService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ExtracurricularController extends Controller
{
    public function __construct(
        protected ExtracurricularService $extracurriculars,
        protected ExtracurricularMentorService $extracurricularMentors,
    ) {}

    public function index(Request $request)
    {
        return Inertia::render("mentor/extracurricular", [
            "extracurricular" => $this->extracurriculars->findForMentor(
                $request->user(),
            ),
        ]);
    }

    public function update(ExtracurricularUpdateRequest $request)
    {
        $mentor = $request->user();

        $this->extracurricularMentors->extracurricularIdOrFail($mentor);

        $data = ExtracurricularInfoData::from($request->validated());

        return $this->runAction(
            fn() => $this->extracurriculars->updateForMentor($mentor, $data),
            __("Extracurricular description updated."),
            __("Failed to update description."),
        );
    }
}
