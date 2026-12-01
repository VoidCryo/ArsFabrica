<?php

namespace App\Http\Controllers;

use App\Services\Extracurricular\ExtracurricularService;
use Inertia\Inertia;
use Throwable;

class HomeController extends Controller
{
    public function __construct(
        protected ExtracurricularService $extracurriculars,
    ) {}

    public function __invoke()
    {
        try {
            $extracurriculars = $this->extracurriculars->latestForHome();
        } catch (Throwable $e) {
            report($e);

            $extracurriculars = collect();
        }

        try {
            $stats = $this->extracurriculars->homeStats();
        } catch (Throwable $e) {
            report($e);

            $stats = ["extracurriculars" => 0, "members" => 0];
        }

        return Inertia::render("welcome", [
            "extracurriculars" => $extracurriculars,
            "stats" => $stats,
        ]);
    }
}
