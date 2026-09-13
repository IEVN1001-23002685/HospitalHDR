<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('servicio_estudio', function (Blueprint $table) {
            $table->foreign('servicio_id')->references('id')->on('servicios')->cascadeOnDelete();
            $table->foreign('estudio_id')->references('id')->on('estudios')->cascadeOnDelete();
        });
    }

    public function down(): void
    {
        Schema::table('servicio_estudio', function (Blueprint $table) {
            $table->dropForeign(['servicio_id']);
            $table->dropForeign(['estudio_id']);
        });
    }
};
