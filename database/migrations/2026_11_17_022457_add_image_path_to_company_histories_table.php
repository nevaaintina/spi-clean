<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('company_histories', function (Blueprint $table) {
            if (!Schema::hasColumn('company_histories', 'description')) {
                $table->text('description')->nullable();
            }
            if (!Schema::hasColumn('company_histories', 'image_path')) {
                $table->string('image_path')->nullable();
            }
        });
    }

    public function down(): void
    {
        Schema::table('company_histories', function (Blueprint $table) {
            $table->dropColumn(['description', 'image_path']);
        });
    }
};