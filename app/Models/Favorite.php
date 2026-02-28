<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Favorite extends Model
{
    protected $fillable = [
        'movie_id',
        'session_id',
    ];

    /**
     * Get the movie that owns the favorite.
     */
    public function movie(): BelongsTo
    {
        return $this->belongsTo(Movie::class);
    }
}

