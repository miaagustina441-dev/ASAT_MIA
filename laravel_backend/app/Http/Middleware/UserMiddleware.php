<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class UserMiddleware
{
    public function handle(Request $request, Closure $next)
    {
        // Jika user tidak login atau bukan user biasa
        if (!$request->user() || $request->user()->role !== 'user') {
            return response()->json(['message' => 'Forbidden'], 403);
        }

        return $next($request);
    }
}
