<?php

namespace App\Notifications;

use App\Enum\RegistrationStatus;
use App\Models\Registration;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;

class RegistrationStatusUpdated extends Notification
{
    use Queueable;

    public function __construct(protected Registration $registration) {}

    public function via(object $notifiable): array
    {
        return ["database"];
    }

    public function toArray(object $notifiable): array
    {
        $status = $this->registration->status->value;

        return [
            "title" =>
                $status === RegistrationStatus::Accepted->value
                    ? "Pendaftaran Diterima"
                    : "Pendaftaran Ditolak",
            "message" =>
                $status === RegistrationStatus::Accepted->value
                    ? "Pendaftaran kamu di ekstrakulikuler {$this->registration->extracurricular->name} diterima."
                    : "Pendaftaran kamu di ekstrakulikuler {$this->registration->extracurricular->name} ditolak.",
            "registration_id" => $this->registration->id,
            "extracurricular_id" => $this->registration->extracurricular_id,
            "status" => $status,
        ];
    }
}
