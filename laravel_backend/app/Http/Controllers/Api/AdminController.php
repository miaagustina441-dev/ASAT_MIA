<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Borrowing;

class AdminController extends Controller
{
    public function __construct()
    {
        $this->middleware(['auth:sanctum','admin']);
    }

    public function allBorrowings()
    {
        return response()->json(Borrowing::with('book','user')->get());
    }
}
