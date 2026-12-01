<?php

use App\Http\Controllers\HomeController;
use App\Http\Controllers\Admins\AdminDashboardController;
use App\Http\Controllers\Admins\ExtracurricularController as AdminExtracurricularController;
use App\Http\Controllers\Admins\ExtracurricularMediaController as AdminExtracurricularMediaController;
use App\Http\Controllers\Admins\ExtracurricularMentorController as AdminExtracurricularMentorController;
use App\Http\Controllers\Admins\MentorController as AdminMentorController;
use App\Http\Controllers\Admins\StudentController as AdminStudentController;
use App\Http\Controllers\Mentor\AttendanceController as MentorAttendanceController;
use App\Http\Controllers\Mentor\ExtracurricularController as MentorExtracurricularController;
use App\Http\Controllers\Mentor\ExtracurricularMediaController as MentorExtracurricularMediaController;
use App\Http\Controllers\Mentor\MemberController;
use App\Http\Controllers\Mentor\MentorDashboardController;
use App\Http\Controllers\Mentor\RegistrationController as MentorRegistrationController;
use App\Http\Controllers\Mentor\ScheduleController as MentorScheduleController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\PublicExtracurricularController;
use App\Http\Controllers\Student\AttendanceController as StudentAttendanceController;
use App\Http\Controllers\Student\ExtracurricularController as StudentExtracurricularController;
use App\Http\Controllers\Student\RegistrationController as StudentRegistrationController;
use App\Http\Controllers\Student\ScheduleController as StudentScheduleController;
use App\Http\Controllers\Student\StudentDashboardController;
use Illuminate\Support\Facades\Route;

Route::get("/", HomeController::class)->name("home");
Route::get("extracurriculars", [
    PublicExtracurricularController::class,
    "index",
])->name("extracurriculars.index");
Route::get("extracurriculars/{extracurricular}", [
    PublicExtracurricularController::class,
    "show",
])
    ->whereNumber("extracurricular")
    ->name("extracurriculars.show");

Route::inertia("tentang", "info/about")->name("about");
Route::inertia("faq", "info/faq")->name("faq");
Route::inertia("kontak", "info/contact")->name("contact");
Route::inertia("kebijakan-privasi", "info/privacy")->name("privacy");
Route::inertia("syarat-ketentuan", "info/terms")->name("terms");

Route::middleware(["auth", "verified", "profile.complete"])->group(function () {
    Route::inertia("dashboard", "dashboard")
        ->name("dashboard")
        ->middleware("redirect.role");

    Route::get("notifications", [NotificationController::class, "index"])->name(
        "notifications.index",
    );
    Route::delete("notifications", [
        NotificationController::class,
        "destroyMany",
    ])->name("notifications.destroy-many");
    Route::post("notifications/read-all", [
        NotificationController::class,
        "markAllAsRead",
    ])->name("notifications.read-all");
    Route::post("notifications/{notification}/read", [
        NotificationController::class,
        "markAsRead",
    ])->name("notifications.read");
    Route::post("notifications/{notification}/unread", [
        NotificationController::class,
        "markAsUnread",
    ])->name("notifications.unread");
    Route::delete("notifications/{notification}", [
        NotificationController::class,
        "destroy",
    ])->name("notifications.destroy");

    Route::middleware("role:admin")
        ->prefix("admin")
        ->group(function () {
            Route::get("dashboard", [
                AdminDashboardController::class,
                "index",
            ])->name("admin.dashboard");

            Route::get("mentors", [
                AdminDashboardController::class,
                "createMentor",
            ])->name("admin.mentors.index");
            Route::post("mentors", [
                AdminMentorController::class,
                "store",
            ])->name("admin.mentors.store");
            Route::put("mentors/{mentor}", [
                AdminMentorController::class,
                "update",
            ])->name("admin.mentors.update");
            Route::delete("mentors/{mentor}", [
                AdminMentorController::class,
                "destroy",
            ])->name("admin.mentors.destroy");

            Route::get("students", [
                AdminDashboardController::class,
                "createStudent",
            ])->name("admin.students.index");
            Route::post("students", [
                AdminStudentController::class,
                "store",
            ])->name("admin.students.store");
            Route::put("students/{student}", [
                AdminStudentController::class,
                "update",
            ])->name("admin.students.update");
            Route::delete("students/{student}", [
                AdminStudentController::class,
                "destroy",
            ])->name("admin.students.destroy");

            Route::get("extracurriculars", [
                AdminDashboardController::class,
                "createExtracurricular",
            ])->name("admin.extracurriculars.index");
            Route::post("extracurriculars", [
                AdminExtracurricularController::class,
                "store",
            ])->name("admin.extracurriculars.store");
            Route::put("extracurriculars/{extracurricular}", [
                AdminExtracurricularController::class,
                "update",
            ])->name("admin.extracurriculars.update");
            Route::delete("extracurriculars/{extracurricular}", [
                AdminExtracurricularController::class,
                "destroy",
            ])->name("admin.extracurriculars.destroy");
            Route::delete("extracurricular-media/{media}", [
                AdminExtracurricularMediaController::class,
                "destroy",
            ])->name("admin.extracurricular-media.destroy");

            Route::get("extracurricular-mentors", [
                AdminDashboardController::class,
                "createExtracurricularMentor",
            ])->name("admin.extracurricular-mentors.index");
            Route::post("extracurricular-mentors", [
                AdminExtracurricularMentorController::class,
                "store",
            ])->name("admin.extracurricular-mentors.store");
            Route::delete("extracurricular-mentors/{extracurricularMentor}", [
                AdminExtracurricularMentorController::class,
                "destroy",
            ])->name("admin.extracurricular-mentors.destroy");
        });

    Route::middleware("role:mentor")
        ->prefix("mentor")
        ->group(function () {
            Route::get("dashboard", [
                MentorDashboardController::class,
                "index",
            ])->name("mentor.dashboard");

            Route::middleware("mentor.has-extracurricular")->group(function () {
                Route::get("schedules", [
                    MentorScheduleController::class,
                    "index",
                ])->name("mentor.schedules.index");
                Route::post("schedules", [
                    MentorScheduleController::class,
                    "store",
                ])->name("mentor.schedules.store");
                Route::put("schedules/{schedule}", [
                    MentorScheduleController::class,
                    "update",
                ])->name("mentor.schedules.update");
                Route::delete("schedules/{schedule}", [
                    MentorScheduleController::class,
                    "destroy",
                ])->name("mentor.schedules.destroy");

                Route::get("registrations", [
                    MentorRegistrationController::class,
                    "index",
                ])->name("mentor.registrations.index");
                Route::post("registrations/{registration}/accept", [
                    MentorRegistrationController::class,
                    "accept",
                ])->name("mentor.registrations.accept");
                Route::post("registrations/{registration}/reject", [
                    MentorRegistrationController::class,
                    "reject",
                ])->name("mentor.registrations.reject");

                Route::get("members", [MemberController::class, "index"])->name(
                    "mentor.members.index",
                );
                Route::delete("members/{registration}", [
                    MemberController::class,
                    "destroy",
                ])->name("mentor.members.destroy");

                Route::get("attendances", [
                    MentorAttendanceController::class,
                    "index",
                ])->name("mentor.attendances.index");
                Route::post("attendances", [
                    MentorAttendanceController::class,
                    "store",
                ])->name("mentor.attendances.store");

                Route::get("extracurricular", [
                    MentorExtracurricularController::class,
                    "index",
                ])->name("mentor.extracurricular.index");
                Route::put("extracurricular", [
                    MentorExtracurricularController::class,
                    "update",
                ])->name("mentor.extracurricular.update");
                Route::delete("extracurricular/media/{media}", [
                    MentorExtracurricularMediaController::class,
                    "destroy",
                ])->name("mentor.extracurricular.media.destroy");
            });
        });

    Route::middleware("role:student")
        ->prefix("student")
        ->group(function () {
            Route::get("dashboard", [
                StudentDashboardController::class,
                "index",
            ])->name("student.dashboard");

            Route::get("extracurriculars", [
                StudentExtracurricularController::class,
                "index",
            ])->name("student.extracurriculars.index");
            Route::post("extracurriculars/{extracurricular}/register", [
                StudentRegistrationController::class,
                "store",
            ])->name("student.registrations.store");

            Route::get("schedules", [
                StudentScheduleController::class,
                "index",
            ])->name("student.schedules.index");

            Route::get("attendances", [
                StudentAttendanceController::class,
                "index",
            ])->name("student.attendances.index");
        });
});

require __DIR__ . "/settings.php";
