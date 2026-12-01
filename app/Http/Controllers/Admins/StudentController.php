<?php

namespace App\Http\Controllers\Admins;

use App\Data\StudentData;
use App\Data\StudentUpdateData;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admins\StudentCreateRequest;
use App\Http\Requests\Admins\StudentUpdateRequest;
use App\Models\User;
use App\Services\Student\StudentService;

class StudentController extends Controller
{
    public function __construct(protected StudentService $students) {}

    public function store(StudentCreateRequest $request)
    {
        $data = StudentData::from($request->validated());

        return $this->runAction(
            fn() => $this->students->create($data),
            __("Student created."),
            __("Student failed to create."),
        );
    }

    public function update(StudentUpdateRequest $request, User $student)
    {
        $data = StudentUpdateData::from($request->validated());

        return $this->runAction(
            fn() => $this->students->update($student, $data),
            __("Student updated."),
            __("Student failed to update."),
        );
    }

    public function destroy(User $student)
    {
        return $this->runAction(
            fn() => $this->students->delete($student),
            __("Student deleted."),
            __("Student failed to delete."),
        );
    }
}
