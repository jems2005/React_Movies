<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Movie extends Model
{
    protected $fillable = [
        'title',
        'overview',
        'poster_path',
        'release_date',
        'vote_average',
    ];

    protected $casts = [
        'vote_average' => 'float',
    ];

    /**
     * Get the favorites for the movie.
     */
    public function favorites(): HasMany
    {
        return $this->hasMany(Favorite::class);
    }
}

