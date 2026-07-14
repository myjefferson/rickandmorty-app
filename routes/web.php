<?php

use App\Http\Controllers\FavoritesController;
use App\Http\Controllers\CharactersController;
use Illuminate\Support\Facades\Route;

Route::get('/', [CharactersController::class, 'index'])->name('home');
Route::get('/characters/{id}', [CharactersController::class, 'show'])->name('character.show');

Route::get('/favorites', [FavoritesController::class, 'index'])->name('favorites.index');
Route::get('/favorites/{id}', [FavoritesController::class, 'show'])->name('favorites.show');
Route::post('/favorites/toggle', [FavoritesController::class, 'toggle'])->name('favorites.toggle');