<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\BookController;
use App\Http\Controllers\Api\BorrowingController;
use App\Http\Controllers\Api\DashboardController;
use Illuminate\Support\Facades\Route;

// ==================== AUTH ====================
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// ==================== PUBLIC BOOKS ====================
Route::get('/books', [BookController::class, 'indexPublic']);
Route::get('/books/{id}', [BookController::class, 'show']);

// ==================== PROTECTED ROUTES ====================
Route::middleware('auth:sanctum')->group(function() {

    /// ---------- ADMIN ONLY ----------
Route::middleware('role:admin')->group(function() {
    Route::get('/dashboard', [DashboardController::class, 'index']);
    Route::get('/admin/books', [BookController::class, 'index']); // list + stats
    Route::post('/books', [BookController::class, 'store']);
    Route::put('/books/{id}', [BookController::class, 'update']);
    Route::delete('/books/{id}', [BookController::class, 'destroy']);
    Route::get('/borrowings', [BorrowingController::class, 'index']);

    // ✅ TAMBAHKAN INI:
    Route::get('/users', [AuthController::class, 'getAllUsers']); // atau buat UserController
});

    // ---------- USER ONLY ----------
    Route::middleware('role:user')->group(function() {
        Route::get('/my-borrowings', [BorrowingController::class, 'myBorrowings']);
        Route::post('/borrowings', [BorrowingController::class, 'store']);
        Route::put('/borrowings/{id}/return', [BorrowingController::class, 'returnBook']);
    });  

    // ---------- LOGOUT ----------
    Route::post('/logout', [AuthController::class, 'logout']);
});
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', function (Request $request) {
        return $request->user();
    });
});