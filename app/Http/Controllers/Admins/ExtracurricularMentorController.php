<?php

namespace App\Http\Controllers\Admins;

use App\Data\ExtracurricularMentorData;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admins\ExtracurricularMentorCreateRequest;
use App\Models\ExtracurricularMentor;
use App\Services\ExtracurricularMentor\ExtracurricularMentorService;

class ExtracurricularMentorController extends Controller
{
    public function __construct(
        protected ExtracurricularMentorService $extracurricularMentors,
    ) {}

    public function store(ExtracurricularMentorCreateRequest $request)
    {
        $data = ExtracurricularMentorData::from($request->validated());

        return $this->runAction(
            fn() => $this->extracurricularMentors->assign($data),
            __("Mentor assigned."),
            __("Mentor failed to assign."),
        );
    }

    public function destroy(ExtracurricularMentor $extracurricularMentor)
    {
        return $this->runAction(
            fn() => $this->extracurricularMentors->unassign(
                $extracurricularMentor,
            ),
            __("Mentor unassigned."),
            __("Mentor failed to unassign."),
        );
    }
}
