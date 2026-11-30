<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /** The language a shared folder's public page opens in when the link has no ?lang= of its own. */
    public function up(): void
    {
        Schema::table('upload_folders', function (Blueprint $table) {
            $table->string('share_lang', 2)->default('hu');
        });
    }

    public function down(): void
    {
        Schema::table('upload_folders', function (Blueprint $table) {
            $table->dropColumn('share_lang');
        });
    }
};
