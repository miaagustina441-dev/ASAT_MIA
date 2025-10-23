<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Borrowing;
use App\Models\Book;
use Illuminate\Support\Facades\Auth;

class BorrowingController extends Controller
{
    // Admin: lihat semua peminjaman
    public function index()
    {
        $borrowings = Borrowing::with(['user', 'book'])->orderBy('borrowed_at', 'desc')->get();
        return response()->json(Borrowing::with('user', 'book')->get());
    }

    // User: lihat peminjaman sendiri
    public function myBorrowings()
    {
        $userId = Auth::id();
        $borrowings = Borrowing::with('book')
            ->where('user_id', $userId)
            ->get();

        return response()->json($borrowings);
    }

    // User: pinjam buku
    public function store(Request $request)
    {
        $request->validate(['book_id' => 'required|exists:books,id']);
        $book = Book::find($request->book_id);

        if ($book->stock <= 0) {
            return response()->json(['message' => 'Stok buku habis'], 400);
        }

        $borrowing = Borrowing::create([
            'user_id' => Auth::id(),
            'book_id' => $book->id,
            'status' => 'borrowed',
        ]);

        $book->decrement('stock');

        return response()->json(['message' => 'Buku berhasil dipinjam', 'borrowing' => $borrowing]);
    }

    // User: kembalikan buku
    public function returnBook($id)
    {
        $borrowing = Borrowing::find($id);
        if (!$borrowing || $borrowing->user_id !== Auth::id()) {
            return response()->json(['message' => 'Data tidak ditemukan'], 404);
        }

        if ($borrowing->status === 'returned') {
            return response()->json(['message' => 'Buku sudah dikembalikan'], 400);
        }

        $borrowing->update(['status' => 'returned']);
        $borrowing->book->increment('stock');

        return response()->json(['message' => 'Buku berhasil dikembalikan']);
    }
}
