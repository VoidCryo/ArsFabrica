<?php

namespace App\Enum;

enum RegistrationStatus: string
{
    case Pending = 'pending';
    case Rejected = 'rejected';
    case Accepted = 'accepted';
}
