<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Book extends Model
{
    protected $fillable = [
        'title',
        'author',
        'publisher',
        'year',      // ✅ tambahkan
        'stock',     // ✅ tambahkan
        'description',
        'cover',
        'status',
    ];

    public function borrowings()
    {
        return $this->hasMany(Borrowing::class);
    }

    protected $appends = ['cover_url'];

    public function getCoverUrlAttribute()
    {
        if ($this->cover) {
            return asset('storage/' . $this->cover);
        }
        return null;
    }
}
