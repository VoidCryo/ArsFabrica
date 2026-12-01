<?php

namespace App\Http\Middleware;

use App\Enum\UserRole;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureProfileCompleted
{
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if (
            $user &&
            $user->role !== UserRole::Admin &&
            !$user->profile()->exists() &&
            !$request->routeIs("profile.create", "profile.store")
        ) {
            return redirect()->route("profile.create");
        }

        return $next($request);
    }
}
