<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Favorite;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Inertia\Inertia;

class CharactersController extends Controller
{
    public function index(Request $request)
    {
        $queryParams = array_filter([
            'name'   => $request->name,
            'status' => $request->status,
            'species'=> $request->species,
            'gender' => $request->gender,
            'page'   => $request->page ?? 1,
        ]);

        $query = http_build_query($queryParams);
        $response = Http::get("https://rickandmortyapi.com/api/character?{$query}");
        
        if ($response->failed()) {
            return Inertia::render('Index', [
                'characters' => ['data' => [], 'current_page' => 1, 'last_page' => 1, 'total' => 0],
                'filters' => $request->only(['name', 'status', 'species', 'gender']),
                'error' => 'Erro ao carregar personagens'
            ]);
        }

        $data = $response->json();

        $favoriteIds = Favorite::where('is_favorite', true)
            ->pluck('api_id')
            ->toArray();

        $results = array_map(function ($character) use ($favoriteIds) {
            $character['is_favorite'] = in_array($character['id'], $favoriteIds);
            return $character;
        }, $data['results'] ?? []);

        $characters = [
            'data' => $results,
            'current_page' => (int) ($request->page ?? 1),
            'last_page' => (int) ($data['info']['pages'] ?? 1),
            'per_page' => 20,
            'total' => (int) ($data['info']['count'] ?? 0),
        ];

        return Inertia::render('Index', [
            'characters' => $characters,
            'filters' => $request->only(['name', 'status', 'species', 'gender']),
        ]);
    }

    public function show($id)
    {
        $favorite = Favorite::where('api_id', $id)->first();
        
        if ($favorite) {
            return Inertia::render('Show', [
                'character' => $favorite->toArray(),
                'is_favorite' => $favorite->is_favorite
            ]);
        }

        // API externa
        $response = Http::get("https://rickandmortyapi.com/api/character/{$id}");
        
        if ($response->failed()) {
            abort(404, 'Personagem não encontrado');
        }
        
        $character = $response->json();
        $character['is_favorite'] = false;
        return Inertia::render('Show', [
            'character' => $character,
            'is_favorite' => false
        ]);
    }
}