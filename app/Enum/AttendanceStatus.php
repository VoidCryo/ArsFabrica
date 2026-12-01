<?php

namespace App\Enum;

enum AttendanceStatus: string
{
    case Alpha = 'alpha';
    case Present = 'present';
    case Sick = 'sick';
    case Permission = 'permission';
}
