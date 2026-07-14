<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Favorite;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Inertia\Inertia;

class FavoritesController extends Controller
{
    public function index()
    {
        $favorites = Favorite::where('is_favorite', true)->paginate(20);
        return Inertia::render('Favorites/Index', [
            'favorites' => $favorites
        ]);
    }

    public function show($id)
    {
        $character = Favorite::where('id', $id)->where('is_favorite', true)->firstOrFail();
        return Inertia::render('Favorites/Show', [
            'character' => $character,
            'is_favorite' => $character->is_favorite
        ]);
    }

    public function toggle(Request $request)
    {
        $request->validate(['api_id' => 'required|integer']);

        $character = Favorite::where('api_id', $request->api_id)->first();

        if (!$character) {
            $response = Http::get("https://rickandmortyapi.com/api/character/{$request->api_id}");
            if ($response->failed()) {
                return back()->with('error', 'Personagem não encontrado na API');
            }
            $data = $response->json();

            $character = Favorite::create([
                'api_id'      => $data['id'],
                'name'        => $data['name'],
                'status'      => $data['status'],
                'species'     => $data['species'],
                'type'        => $data['type'] ?? null,
                'gender'      => $data['gender'],
                'image'       => $data['image'],
                'url'         => $data['url'],
                'episode'     => $data['episode'],
                'is_favorite' => true,
            ]);
        } else {
            $character->is_favorite = !$character->is_favorite;
            $character->save();
        }

        return back()->with('success', $character->is_favorite ? '⭐ Adicionado aos favoritos!' : '💔 Removido dos favoritos!');
    }
}