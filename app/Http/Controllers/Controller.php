<?php

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Throwable;

abstract class Controller
{
    protected function runAction(
        callable $action,
        string $successMessage,
        string $errorMessage,
    ): RedirectResponse {
        try {
            $success = (bool) $action();
        } catch (Throwable $e) {
            report($e);
            $success = false;
        }

        Inertia::flash("toast", [
            "type" => $success ? "success" : "error",
            "message" => $success ? $successMessage : $errorMessage,
        ]);

        return back();
    }
}
