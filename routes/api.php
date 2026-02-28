<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\MovieController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/

Route::get('/movies', [MovieController::class, 'index']);
Route::get('/movies/search', [MovieController::class, 'search']);
Route::get('/movies/favorites', [MovieController::class, 'favorites']);
Route::post('/movies/favorites', [MovieController::class, 'addFavorite']);
Route::delete('/movies/favorites/{movieId}', [MovieController::class, 'removeFavorite']);
Route::get('/movies/{movieId}/is-favorite', [MovieController::class, 'isFavorite']);

