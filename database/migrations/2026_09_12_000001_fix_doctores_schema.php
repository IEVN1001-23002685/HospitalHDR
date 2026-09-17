<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('doctores', function (Blueprint $table) {
            $table->string('slug', 150)->nullable()->after('nombre');
            $table->string('apellido', 150)->nullable()->after('nombre');
            $table->string('grado', 50)->nullable()->after('id');
            $table->string('grado_prefijo', 10)->nullable()->after('grado');
            $table->string('alias', 150)->nullable()->after('apellido');
            $table->string('cedula', 50)->nullable()->after('consultorio');
            $table->string('horario', 100)->nullable()->after('cedula');
            $table->string('imagen_perfil')->nullable()->after('imagen');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::table('doctores', function (Blueprint $table) {
            $table->dropColumn([
                'slug', 'apellido', 'grado', 'grado_prefijo',
                'alias', 'cedula', 'horario', 'imagen_perfil',
                'created_at', 'updated_at',
            ]);
        });
    }
};
