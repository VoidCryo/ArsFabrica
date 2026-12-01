<?php

namespace App\Notifications;

use App\Models\Registration;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;

class NewRegistrationSubmitted extends Notification
{
    use Queueable;

    public function __construct(protected Registration $registration) {}

    public function via(object $notifiable): array
    {
        return ["database"];
    }

    public function toArray(object $notifiable): array
    {
        return [
            "title" => "Pendaftar Baru",
            "message" => "{$this->registration->student->name} mendaftar ke ekstrakulikuler {$this->registration->extracurricular->name}.",
            "registration_id" => $this->registration->id,
            "extracurricular_id" => $this->registration->extracurricular_id,
        ];
    }
}
