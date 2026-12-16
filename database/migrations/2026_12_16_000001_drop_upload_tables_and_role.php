<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        DB::table('users')->where('role', 'upload')->update(['role' => 'user']);

        // In foreign key order. image_uploads is the pre-2026 key table, kept until now as a rollback copy.
        foreach (['image_upload_keys', 'uploads', 'upload_folders', 'image_uploads'] as $table) {
            Schema::dropIfExists($table);
        }
    }

    public function down(): void
    {
        throw new RuntimeException('The upload tables were dropped with their data; restore them from a database backup.');
    }
};
