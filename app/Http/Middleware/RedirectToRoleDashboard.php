<?php

namespace App\Http\Middleware;

use App\Enum\UserRole;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class RedirectToRoleDashboard
{
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if ($user) {
            return match ($user->role) {
                UserRole::Admin => redirect()->route("admin.dashboard"),
                UserRole::Mentor => redirect()->route("mentor.dashboard"),
                UserRole::Student => redirect()->route("student.dashboard"),
            };
        }

        return $next($request);
    }
}
