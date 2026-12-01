<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\Response;

class EnsureMentorHasExtracurricular
{
    public function handle(Request $request, Closure $next): Response
    {
        $hasExtracurricular = (bool) $request
            ->user()
            ->extracurriculars()
            ->pluck("extracurricular_id")
            ->first();

        if (!$hasExtracurricular) {
            Inertia::flash("toast", [
                "type" => "error",
                "message" => __(
                    "You are not assigned to any extracurricular yet. Please contact an admin.",
                ),
            ]);

            return redirect()->route("mentor.dashboard");
        }

        return $next($request);
    }
}
