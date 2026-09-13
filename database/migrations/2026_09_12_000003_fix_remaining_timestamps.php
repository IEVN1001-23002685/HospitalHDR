<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('categorias_especialidad', function (Blueprint $table) {
            $table->timestamps();
        });

        Schema::table('especialidades', function (Blueprint $table) {
            $table->timestamps();
        });

        Schema::table('estudios', function (Blueprint $table) {
            $table->timestamps();
        });

        Schema::table('servicio_estudio', function (Blueprint $table) {
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::table('categorias_especialidad', function (Blueprint $table) {
            $table->dropTimestamps();
        });

        Schema::table('especialidades', function (Blueprint $table) {
            $table->dropTimestamps();
        });

        Schema::table('estudios', function (Blueprint $table) {
            $table->dropTimestamps();
        });

        Schema::table('servicio_estudio', function (Blueprint $table) {
            $table->dropTimestamps();
        });
    }
};
