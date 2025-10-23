<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use App\Models\Book;
use App\Models\Borrowing;

class BookController extends Controller
{
    // Publik: semua user bisa lihat daftar buku
    public function indexPublic()
    {
        return response()->json(Book::all());
    }

    // Admin: daftar buku + statistik
    public function index()
    {
        $books = Book::all();

        $stats = [
            'totalBooks' => $books->count(),
            'totalBorrowed' => Borrowing::where('status', 'borrowed')->count(),
            'totalReturned' => Borrowing::where('status', 'returned')->count(),
            'totalAvailable' => $books->sum('stock'),
        ];

        return response()->json([
            'books' => $books,
            'stats' => $stats,
        ]);
    }

    public function show($id)
    {
        $book = Book::find($id);
        if (!$book) {
            return response()->json(['message' => 'Buku tidak ditemukan'], 404);
        }
        return response()->json($book);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'author' => 'required|string|max:255',
            'publisher' => 'required|string|max:255',
            'year' => 'required|numeric|min:1900|max:2025',
            'stock' => 'required|integer|min:0',
            'cover' => 'nullable|image|mimes:jpg,jpeg,png,gif|max:2048', // maks 2MB
        ]);

        $coverPath = null;
        if ($request->hasFile('cover')) {
            $coverPath = $request->file('cover')->store('covers', 'public');
        }

        $book = Book::create([
            'title' => $validated['title'],
            'author' => $validated['author'],
            'publisher' => $validated['publisher'],
            'year' => $validated['year'],
            'stock' => $validated['stock'],
            'cover' => $coverPath,
        ]);

        return response()->json([
            'message' => 'Buku berhasil ditambahkan!',
            'book' => $book
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $book = Book::find($id);
        if (!$book) {
            return response()->json(['message' => 'Buku tidak ditemukan'], 404);
        }

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'author' => 'required|string|max:255',
            'publisher' => 'required|string|max:255',
            'year' => 'required|numeric|min:1900|max:2025',
            'stock' => 'required|integer|min:0',
            'cover' => 'nullable|image|mimes:jpg,jpeg,png,gif|max:2048',
        ]);

        // Jika ada file cover baru, hapus yang lama
        if ($request->hasFile('cover')) {
            if ($book->cover) {
                Storage::disk('public')->delete($book->cover);
            }
            $book->cover = $request->file('cover')->store('covers', 'public');
        }

        $book->update([
            'title' => $validated['title'],
            'author' => $validated['author'],
            'publisher' => $validated['publisher'],
            'year' => $validated['year'],
            'stock' => $validated['stock'],
            'cover' => $book->cover, // tetap simpan path terbaru
        ]);

        return response()->json([
            'message' => 'Buku berhasil diperbarui!',
            'book' => $book
        ]);
    }

    public function destroy($id)
    {
        $book = Book::find($id);
        if (!$book) {
            return response()->json(['message' => 'Buku tidak ditemukan'], 404);
        }

        // Hapus file cover jika ada
        if ($book->cover) {
            Storage::disk('public')->delete($book->cover);
        }

        $book->delete();

        return response()->json(['message' => 'Buku berhasil dihapus!']);
    }
}