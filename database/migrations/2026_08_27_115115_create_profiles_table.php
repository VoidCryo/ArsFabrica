<?php


use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('profiles', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('avatar')->nullable();
            $table->string('fullname');
            $table->text('bio')->nullable();
            $table->enum('grade', [
                'X',
                'XI',
                'XII'
            ])->nullable();
            $table->enum('major', [
                'PPLG',
                'DKV',
                'KCS',
                'Kuliner',
                'Perhotelan',
                'Busana'
            ])->nullable();
            $table->date('birthday');
            $table->string('phone_number');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('profiles');
    }
};
