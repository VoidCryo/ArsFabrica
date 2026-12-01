<?php

namespace App\Http\Middleware;

use App\Models\Profile;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = "app";

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            "name" => config("app.name"),
            "auth" => [
                "user" => $request->user(),
                "profile" => $request->user()
                    ? Profile::ForUser(Auth::id())->first()
                    : null,
            ],
            "unreadNotifications" => fn() => $request->user()
                ? $request->user()->unreadNotifications()->count()
                : 0,
            "sidebarOpen" =>
                !$request->hasCookie("sidebar_state") ||
                $request->cookie("sidebar_state") === "true",
        ];
    }
}
