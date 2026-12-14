<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        if (!Schema::hasTable('projects')) {
            Schema::create('projects', function (Blueprint $table) {
                $table->id();
                $table->string('title')->nullable();
                $table->string('location')->nullable();
                $table->string('year', 20)->nullable();
                $table->string('image');
                $table->text('description')->nullable();
                $table->timestamps();
            });
        } else {    
            Schema::table('projects', function (Blueprint $table) {
                $table->string('year', 20)->nullable()->change();
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('projects');
    }
};