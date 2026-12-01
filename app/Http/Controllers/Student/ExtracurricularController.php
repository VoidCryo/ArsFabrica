<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Services\Extracurricular\ExtracurricularService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Throwable;

class ExtracurricularController extends Controller
{
    public function __construct(
        protected ExtracurricularService $extracurriculars,
    ) {}

    public function index(Request $request)
    {
        $term = $request->input("search");
        $sort = $request->input("sort");

        try {
            $extracurriculars = $this->extracurriculars->paginateForStudent(
                $request->user(),
                $term,
                $sort,
            );
        } catch (Throwable $e) {
            report($e);

            Inertia::flash("toast", [
                "type" => "error",
                "message" => __("Failed to load extracurriculars."),
            ]);

            $extracurriculars = collect();
        }

        return Inertia::render("student/extracurricular", [
            "extracurriculars" => $extracurriculars,
            "filters" => [
                "search" => $term,
                "sort" => $sort,
            ],
        ]);
    }
}
