<?php

use App\Http\Controllers\Settings\AccountController;
use App\Http\Controllers\Settings\ProfileController;
use App\Http\Controllers\Settings\SecurityController;
use Illuminate\Auth\Middleware\RequirePassword;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Storage;

Route::get("/file/{path}", function (string $path) {
    $disk = Storage::disk("public");

    abort_unless($disk->exists($path), 404);

    return $disk->response($path, null, [
        "Cache-Control" => "public, max-age=86400",
    ]);
})
    ->where("path", ".*")
    ->name("storage.file");

Route::middleware(["auth"])->group(function () {
    Route::get("profile", [ProfileController::class, "create"])->name(
        "profile.create",
    );
    Route::post("profile", [ProfileController::class, "store"])->name(
        "profile.store",
    );

    Route::redirect("settings", "/settings/account");

    Route::get("settings/account", [AccountController::class, "edit"])->name(
        "account.edit",
    );
    Route::patch("settings/account", [
        AccountController::class,
        "update",
    ])->name("account.update");

    Route::get("settings/profile", [ProfileController::class, "edit"])->name(
        "profile.edit",
    );
    Route::patch("settings/profile", [
        ProfileController::class,
        "update",
    ])->name("profile.update");
});

Route::middleware(["auth", "verified"])->group(function () {
    Route::delete("settings/account", [
        AccountController::class,
        "destroy",
    ])->name("account.destroy");

    Route::get("settings/security", [SecurityController::class, "edit"])
        ->middleware(RequirePassword::class)
        ->name("security.edit");

    Route::put("settings/password", [SecurityController::class, "update"])
        ->middleware("throttle:6,1")
        ->name("user-password.update");

    Route::inertia("settings/appearance", "settings/appearance")->name(
        "appearance.edit",
    );
});
