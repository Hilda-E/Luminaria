<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('ubicacions', function (Blueprint $table) {
            $table->foreignId('zona_id')
                ->nullable()
                ->constrained('zonas')
                ->onDelete('set null');
        });
    }

    public function down(): void
    {
        Schema::table('ubicacions', function (Blueprint $table) {
            $table->dropForeign(['zona_id']);
            $table->dropColumn('zona_id');
        });
    }
};