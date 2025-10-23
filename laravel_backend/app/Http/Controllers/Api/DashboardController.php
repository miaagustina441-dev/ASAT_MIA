<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Book;
use App\Models\Borrowing;

class DashboardController extends Controller
{
    public function index()
    {
        $data = [
            'total_users' => User::count(),
            'total_books' => Book::count(),
            'total_borrowings' => Borrowing::count(),
            'available_books' => Book::where('status', 'available')->count(),
            'recent_activities' => Borrowing::with(['user', 'book'])
                ->orderBy('created_at', 'desc')
                ->take(5)
                ->get(),
        ];

        return response()->json($data);
    }
}
