<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Book;
use App\Models\Borrowing;
use App\Models\User;
use Illuminate\Http\JsonResponse;

class DashboardController extends Controller
{
    public function index(): JsonResponse
    {
        try {
            $totalUsers = User::count();
            $totalBooks = Book::count();
            $totalBorrowings = Borrowing::count();
            $availableBooks = Book::where('status', 'available')->count();

            $recentActivity = Borrowing::with('user', 'book')
                ->latest()
                ->take(5)
                ->get();

            return response()->json([
                'status' => true,
                'data' => [
                    'total_users' => $totalUsers,
                    'total_books' => $totalBooks,
                    'total_borrowings' => $totalBorrowings,
                    'available_books' => $availableBooks,
                    'recent_activity' => $recentActivity,
                ]
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Terjadi kesalahan saat mengambil data dashboard.',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}