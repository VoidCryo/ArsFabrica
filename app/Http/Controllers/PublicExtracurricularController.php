<?php

namespace App\Http\Controllers;

use App\Models\Extracurricular;
use App\Services\Extracurricular\ExtracurricularService;
use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator;
use Inertia\Inertia;
use Throwable;

class PublicExtracurricularController extends Controller
{
    public function __construct(
        protected ExtracurricularService $extracurriculars,
    ) {}

    public function index(Request $request)
    {
        $term = $request->input("search");
        $sort = $request->input("sort");

        try {
            $extracurriculars = $this->extracurriculars->paginatePublic(
                $term,
                $sort,
            );
        } catch (Throwable $e) {
            report($e);

            Inertia::flash("toast", [
                "type" => "error",
                "message" => __("Failed to load extracurriculars."),
            ]);

            $extracurriculars = new LengthAwarePaginator([], 0, 9);
        }

        return Inertia::render("extracurriculars/index", [
            "extracurriculars" => $extracurriculars,
            "filters" => ["search" => $term, "sort" => $sort],
        ]);
    }

    public function show(Request $request, Extracurricular $extracurricular)
    {
        return Inertia::render(
            "extracurriculars/show",
            $this->extracurriculars->detail(
                $extracurricular->id,
                $request->user(),
            ),
        );
    }
}
