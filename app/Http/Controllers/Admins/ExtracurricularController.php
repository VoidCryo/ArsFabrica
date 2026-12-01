<?php

namespace App\Http\Controllers\Admins;

use App\Data\ExtracurricularData;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admins\ExtracurricularCreateRequest;
use App\Http\Requests\Admins\ExtracurricularUpdateRequest;
use App\Models\Extracurricular;
use App\Services\Extracurricular\ExtracurricularService;

class ExtracurricularController extends Controller
{
    public function __construct(
        protected ExtracurricularService $extracurriculars,
    ) {}

    public function store(ExtracurricularCreateRequest $request)
    {
        $data = ExtracurricularData::from($request->validated());

        return $this->runAction(
            fn() => $this->extracurriculars->create($data),
            __("Extracurricular created."),
            __("Extracurricular failed to create."),
        );
    }

    public function update(
        ExtracurricularUpdateRequest $request,
        Extracurricular $extracurricular,
    ) {
        $data = ExtracurricularData::from($request->validated());

        return $this->runAction(
            fn() => $this->extracurriculars->update($extracurricular, $data),
            __("Extracurricular updated."),
            __("Extracurricular failed to update."),
        );
    }

    public function destroy(Extracurricular $extracurricular)
    {
        return $this->runAction(
            fn() => $this->extracurriculars->delete($extracurricular),
            __("Extracurricular deleted."),
            __("Extracurricular failed to delete."),
        );
    }
}
