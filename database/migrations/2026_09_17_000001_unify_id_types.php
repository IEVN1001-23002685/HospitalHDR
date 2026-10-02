<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Los nombres de FK en formato "table_ibfk_N" provienen de dumps de MySQL
        // y no existen en otras bases (SQLite no soporta dropForeign por nombre).
        if (DB::connection()->getDriverName() === 'mysql') {
            Schema::table('especialidades', function (Blueprint $table) {
                $table->dropForeign('especialidades_ibfk_1');
            });

            Schema::table('doctores', function (Blueprint $table) {
                $table->dropForeign('doctores_ibfk_1');
            });
        }

        Schema::table('categorias_especialidad', function (Blueprint $table) {
            $table->bigIncrements('id')->change();
        });

        Schema::table('especialidades', function (Blueprint $table) {
            $table->bigIncrements('id')->change();
            $table->unsignedBigInteger('categoria_id')->nullable()->index()->change();
        });

        Schema::table('doctores', function (Blueprint $table) {
            $table->unsignedBigInteger('especialidad_id')->nullable()->change();
        });

        Schema::table('especialidades', function (Blueprint $table) {
            $table->foreign('categoria_id')->references('id')->on('categorias_especialidad')->onUpdate('no action')->onDelete('set null');
        });

        Schema::table('doctores', function (Blueprint $table) {
            $table->foreign('especialidad_id')->references('id')->on('especialidades')->onUpdate('no action')->onDelete('set null');
        });
    }

    public function down(): void
    {
        if (DB::connection()->getDriverName() === 'mysql') {
            Schema::table('especialidades', function (Blueprint $table) {
                $table->dropForeign(['categoria_id']);
            });

            Schema::table('doctores', function (Blueprint $table) {
                $table->dropForeign(['especialidad_id']);
            });
        }

        Schema::table('doctores', function (Blueprint $table) {
            $table->integer('especialidad_id')->nullable()->change();
        });

        Schema::table('especialidades', function (Blueprint $table) {
            $table->integer('id', true)->change();
            $table->integer('categoria_id')->nullable()->index()->change();
        });

        Schema::table('categorias_especialidad', function (Blueprint $table) {
            $table->integer('id', true)->change();
        });

        Schema::table('especialidades', function (Blueprint $table) {
            $table->foreign('categoria_id')->references('id')->on('categorias_especialidad')->onUpdate('no action')->onDelete('set null');
        });

        Schema::table('doctores', function (Blueprint $table) {
            $table->foreign('especialidad_id')->references('id')->on('especialidades')->onUpdate('no action')->onDelete('set null');
        });
    }
};
