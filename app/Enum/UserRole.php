<?php

namespace App\Enum;

enum UserRole: string
{
    case Admin = 'admin';
    case Mentor = 'mentor';
    case Student = 'student';
}
