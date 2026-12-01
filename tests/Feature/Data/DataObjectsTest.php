<?php

use App\Data\AttendanceData;
use App\Data\ExtracurricularData;
use App\Data\ExtracurricularInfoData;
use App\Data\MentorData;
use App\Data\MentorUpdateData;
use App\Data\ProfileData;
use App\Data\ScheduleData;
use App\Data\StudentData;
use App\Data\StudentUpdateData;
use App\Enum\AttendanceStatus;
use App\Enum\ProfileGrade;
use App\Enum\ProfileMajor;
use App\Enum\ScheduleDay;

it('builds ScheduleData and keeps the time/date formats', function () {
    $data = ScheduleData::from([
        'title' => 'Latihan Rutin',
        'day' => 'monday',
        'start_time' => '14:30',
        'end_time' => '16:00',
        'date' => null,
    ]);

    expect($data->day)->toBe(ScheduleDay::Monday)
        ->and($data->start_time->format('H:i'))->toBe('14:30')
        ->and($data->date)->toBeNull()
        ->and($data->toArray()['start_time'])->toBe('14:30');
});

it('builds AttendanceData with an enum status', function () {
    $data = AttendanceData::from(['registration_id' => '1', 'schedule_id' => '2', 'status' => 'sick']);

    expect($data->status)->toBe(AttendanceStatus::Sick)
        ->and($data->registration_id)->toBe(1);
});

it('builds mentor data with and without optional fields', function () {
    $create = MentorData::from([
        'name' => 'Budi', 'email' => 'budi@example.com', 'password' => 'secret123',
        'fullname' => 'Budi Santoso', 'birthday' => '1990-01-01', 'phone_number' => '628123456789',
    ]);
    $update = MentorUpdateData::from([
        'name' => 'Budi', 'email' => 'budi@example.com',
        'fullname' => 'Budi Santoso', 'birthday' => '1990-01-01', 'phone_number' => '628123456789',
    ]);

    expect($create->birthday->format('Y-m-d'))->toBe('1990-01-01')
        ->and($create->bio)->toBeNull()
        ->and($update->password)->toBeNull()
        ->and($update->avatar)->toBeNull();
});

it('builds student data with enums', function () {
    $payload = [
        'name' => 'Sari', 'email' => 'sari@example.com', 'fullname' => 'Sari Dewi',
        'grade' => 'XI', 'major' => 'PPLG', 'birthday' => '2008-02-02', 'phone_number' => '628123456789',
    ];

    $create = StudentData::from([...$payload, 'password' => 'secret123']);
    $update = StudentUpdateData::from($payload);

    expect($create->grade)->toBe(ProfileGrade::XI)
        ->and($create->major)->toBe(ProfileMajor::PPLG)
        ->and($update->password)->toBeNull();
});

it('allows a profile without grade and major (mentor)', function () {
    $data = ProfileData::from([
        'fullname' => 'Pak Mentor', 'birthday' => '1990-01-01', 'phone_number' => '628123456789',
    ]);

    expect($data->grade)->toBeNull()->and($data->major)->toBeNull();
});

it('builds extracurricular data with optional schedule info and photos', function () {
    $admin = ExtracurricularData::from(['name' => 'Paskibra', 'description' => 'Baris-berbaris']);
    $mentor = ExtracurricularInfoData::from(['description' => 'Baru', 'schedule_info' => 'Senin 14.00']);

    expect($admin->schedule_info)->toBeNull()->and($admin->photos)->toBeNull()
        ->and($mentor->schedule_info)->toBe('Senin 14.00');
});
