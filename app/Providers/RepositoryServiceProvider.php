<?php

namespace App\Providers;

use App\Repositories\AttendanceRepository;
use App\Repositories\Contracts\AttendanceRepositoryInterface;
use App\Repositories\Contracts\ExtracurricularMediaRepositoryInterface;
use App\Repositories\Contracts\ExtracurricularMentorRepositoryInterface;
use App\Repositories\Contracts\ExtracurricularRepositoryInterface;
use App\Repositories\Contracts\ProfileRepositoryInterface;
use App\Repositories\Contracts\RegistrationRepositoryInterface;
use App\Repositories\Contracts\ScheduleRepositoryInterface;
use App\Repositories\Contracts\UserRepositoryInterface;
use App\Repositories\ExtracurricularMediaRepository;
use App\Repositories\ExtracurricularMentorRepository;
use App\Repositories\ExtracurricularRepository;
use App\Repositories\ProfileRepository;
use App\Repositories\RegistrationRepository;
use App\Repositories\ScheduleRepository;
use App\Repositories\UserRepository;
use Illuminate\Support\ServiceProvider;

class RepositoryServiceProvider extends ServiceProvider
{
    public array $bindings = [
        UserRepositoryInterface::class => UserRepository::class,
        ProfileRepositoryInterface::class => ProfileRepository::class,
        ExtracurricularRepositoryInterface::class =>
            ExtracurricularRepository::class,
        ExtracurricularMediaRepositoryInterface::class =>
            ExtracurricularMediaRepository::class,
        ExtracurricularMentorRepositoryInterface::class =>
            ExtracurricularMentorRepository::class,
        RegistrationRepositoryInterface::class => RegistrationRepository::class,
        ScheduleRepositoryInterface::class => ScheduleRepository::class,
        AttendanceRepositoryInterface::class => AttendanceRepository::class,
    ];
}
