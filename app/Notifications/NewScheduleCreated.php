<?php

namespace App\Notifications;

use App\Models\Schedule;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;

class NewScheduleCreated extends Notification
{
    use Queueable;

    public function __construct(protected Schedule $schedule) {}

    public function via(object $notifiable): array
    {
        return ["database"];
    }

    public function toArray(object $notifiable): array
    {
        return [
            "title" => "Jadwal Latihan Baru",
            "message" => "Jadwal baru \"{$this->schedule->title}\" telah dibuat untuk {$this->schedule->extracurricular->name}.",
            "schedule_id" => $this->schedule->id,
            "extracurricular_id" => $this->schedule->extracurricular_id,
        ];
    }
}
