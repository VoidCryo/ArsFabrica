<?php

namespace App\Enum;

enum NotificationType: string
{
    case Registration = 'registration';
    case Attendance = 'attendance';
    case Schedule = 'schedule';
    case General = 'general';
}
