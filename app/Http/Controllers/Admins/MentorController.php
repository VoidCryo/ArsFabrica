<?php

namespace App\Http\Controllers\Admins;

use App\Data\MentorData;
use App\Data\MentorUpdateData;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admins\MentorCreateRequest;
use App\Http\Requests\Admins\MentorUpdateRequest;
use App\Models\User;
use App\Services\Mentor\MentorService;

class MentorController extends Controller
{
    public function __construct(protected MentorService $mentors) {}

    public function store(MentorCreateRequest $request)
    {
        $data = MentorData::from($request->validated());

        return $this->runAction(
            fn() => $this->mentors->create($data),
            __("Mentor created."),
            __("Mentor failed to create."),
        );
    }

    public function update(MentorUpdateRequest $request, User $mentor)
    {
        $data = MentorUpdateData::from($request->validated());

        return $this->runAction(
            fn() => $this->mentors->update($mentor, $data),
            __("Mentor updated."),
            __("Mentor failed to update."),
        );
    }

    public function destroy(User $mentor)
    {
        return $this->runAction(
            fn() => $this->mentors->delete($mentor),
            __("Mentor deleted."),
            __("Mentor failed to delete."),
        );
    }
}
