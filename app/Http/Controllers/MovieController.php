<?php

namespace App\Http\Controllers;

use App\Models\Movie;
use App\Models\Favorite;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class MovieController extends Controller
{
    /**
     * Get all movies (popular movies).
     */
    public function index()
    {
        $movies = Movie::all();
        return response()->json($movies);
    }

    /**
     * Search movies by title.
     */
    public function search(Request $request)
    {
        $query = $request->get('q', '');

        if (empty($query)) {
            return response()->json(Movie::all());
        }

        $movies = Movie::where('title', 'like', "%{$query}%")->get();
        return response()->json($movies);
    }

    /**
     * Get favorite movies for a session.
     */
    public function favorites(Request $request)
    {
        $sessionId = $request->session()->getId();

        $favorites = Favorite::with('movie')
            ->where('session_id', $sessionId)
            ->get()
            ->pluck('movie');

        return response()->json($favorites);
    }

    /**
     * Add a movie to favorites.
     */
    public function addFavorite(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'movie_id' => 'required|exists:movies,id',
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()], 422);
        }

        $sessionId = $request->session()->getId();

        // Check if already favorited
        $exists = Favorite::where('movie_id', $request->movie_id)
            ->where('session_id', $sessionId)
            ->exists();

        if ($exists) {
            return response()->json(['message' => 'Movie already in favorites'], 400);
        }

        $favorite = Favorite::create([
            'movie_id' => $request->movie_id,
            'session_id' => $sessionId,
        ]);

        return response()->json($favorite, 201);
    }

    /**
     * Remove a movie from favorites.
     */
    public function removeFavorite(Request $request, $movieId)
    {
        $sessionId = $request->session()->getId();

        $favorite = Favorite::where('movie_id', $movieId)
            ->where('session_id', $sessionId)
            ->first();

        if (!$favorite) {
            return response()->json(['error' => 'Favorite not found'], 404);
        }

        $favorite->delete();

        return response()->json(['message' => 'Favorite removed successfully']);
    }

    /**
     * Check if a movie is in favorites.
     */
    public function isFavorite(Request $request, $movieId)
    {
        $sessionId = $request->session()->getId();

        $isFavorite = Favorite::where('movie_id', $movieId)
            ->where('session_id', $sessionId)
            ->exists();

        return response()->json(['is_favorite' => $isFavorite]);
    }
}

