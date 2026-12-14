<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class TrackVisitor
{
    public function handle(Request $request, Closure $next)
    {
        // Abaikan jika yang diakses adalah halaman admin
        if (!$request->is('admin*')) {
            DB::table('visitors')->insertOrIgnore([
                'ip_address' => $request->ip(),
                'visit_date' => now()->toDateString(),
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }

        return $next($request);
    }
}