<?php

namespace App\Http\Controllers\Mentor;

use App\Enum\ProfileGrade;
use App\Enum\ProfileMajor;
use App\Http\Controllers\Controller;
use App\Models\Registration;
use App\Services\Member\MemberService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;
use Throwable;

class MemberController extends Controller
{
    public function __construct(protected MemberService $members) {}

    public function index(Request $request)
    {
        $term = $request->input("search");
        $grade = ProfileGrade::tryFrom((string) $request->input("grade"));
        $major = ProfileMajor::tryFrom((string) $request->input("major"));

        try {
            $members = $this->members->paginateForMentor(
                $request->user(),
                $term,
                $grade,
                $major,
            );
        } catch (HttpExceptionInterface $e) {
            throw $e;
        } catch (Throwable $e) {
            report($e);

            Inertia::flash("toast", [
                "type" => "error",
                "message" => __("Failed to load members."),
            ]);

            $members = collect();
        }

        return Inertia::render("mentor/member", [
            "members" => $members,
            "grades" => ProfileGrade::cases(),
            "majors" => ProfileMajor::cases(),
            "filters" => [
                "search" => $term,
                "grade" => $grade?->value,
                "major" => $major?->value,
            ],
        ]);
    }

    public function destroy(Request $request, Registration $registration)
    {
        $this->members->ensureOwns($request->user(), $registration);

        return $this->runAction(
            fn() => $this->members->remove($registration),
            __("Member removed."),
            __("Failed to remove member."),
        );
    }
}
