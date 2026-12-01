<?php

namespace App\Http\Controllers\Admins;

use App\Enum\ProfileGrade;
use App\Enum\ProfileMajor;
use App\Http\Controllers\Controller;
use App\Services\Admin\AdminDashboardService;
use App\Services\Extracurricular\ExtracurricularService;
use App\Services\ExtracurricularMentor\ExtracurricularMentorService;
use App\Services\Mentor\MentorService;
use App\Services\Student\StudentService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Throwable;

class AdminDashboardController extends Controller
{
    public function __construct(
        protected AdminDashboardService $dashboard,
        protected MentorService $mentors,
        protected StudentService $students,
        protected ExtracurricularService $extracurriculars,
        protected ExtracurricularMentorService $extracurricularMentors,
    ) {}

    public function index()
    {
        try {
            $props = $this->dashboard->getDashboardData();
        } catch (Throwable $e) {
            report($e);

            Inertia::flash("toast", [
                "type" => "error",
                "message" => __("Failed to load dashboard data."),
            ]);

            $props = $this->dashboard->emptyDashboardData();
        }

        return Inertia::render("admins/dashboard", $props);
    }

    public function createMentor(Request $request)
    {
        $term = $request->input("search");

        try {
            $mentors = $this->mentors->paginate($term);
        } catch (Throwable $e) {
            report($e);

            Inertia::flash("toast", [
                "type" => "error",
                "message" => __("Failed to load mentors."),
            ]);

            $mentors = collect();
        }

        return Inertia::render("admins/mentor", [
            "mentors" => $mentors,
            "filters" => [
                "search" => $term,
            ],
        ]);
    }

    public function createStudent(Request $request)
    {
        $term = $request->input("search");
        $grade = ProfileGrade::tryFrom((string) $request->input("grade"));
        $major = ProfileMajor::tryFrom((string) $request->input("major"));

        try {
            $students = $this->students->paginate($term, $grade, $major);
        } catch (Throwable $e) {
            report($e);

            Inertia::flash("toast", [
                "type" => "error",
                "message" => __("Failed to load students."),
            ]);

            $students = collect();
        }

        return Inertia::render("admins/student", [
            "students" => $students,
            "grades" => ProfileGrade::cases(),
            "majors" => ProfileMajor::cases(),
            "filters" => [
                "search" => $term,
                "grade" => $grade?->value,
                "major" => $major?->value,
            ],
        ]);
    }

    public function createExtracurricular(Request $request)
    {
        $term = $request->input("search");

        try {
            $extracurriculars = $this->extracurriculars->paginateForAdmin(
                $term,
            );
        } catch (Throwable $e) {
            report($e);

            Inertia::flash("toast", [
                "type" => "error",
                "message" => __("Failed to load extracurriculars."),
            ]);

            $extracurriculars = collect();
        }

        return Inertia::render("admins/extracurrilar", [
            "extracurrilar" => $extracurriculars,
            "filters" => [
                "search" => $term,
            ],
        ]);
    }

    public function createExtracurricularMentor(Request $request)
    {
        $term = $request->input("search");

        $mentorTerm = $request->input("mentor-search");
        $extracurricularTerm = $request->input("extracurrilar-search");

        try {
            $props = [
                "extracurrilar_mentors" => $this->extracurricularMentors->paginate(
                    $term,
                ),
                "mentors" => $this->mentors->paginate($mentorTerm, false),
                "extracurriculars" => $this->extracurriculars->paginateForAdmin(
                    $extracurricularTerm,
                ),
            ];
        } catch (Throwable $e) {
            report($e);

            Inertia::flash("toast", [
                "type" => "error",
                "message" => __("Failed to load data."),
            ]);

            $props = [
                "extracurrilar_mentors" => collect(),
                "mentors" => collect(),
                "extracurriculars" => collect(),
            ];
        }

        return Inertia::render("admins/extracurrilar-mentor", [
            ...$props,
            "filters" => [
                "search" => $term,
                "mentorSearch" => $mentorTerm,
                "extracurricularSearch" => $extracurricularTerm,
            ],
        ]);
    }
}
