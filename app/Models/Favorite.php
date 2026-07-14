<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Favorite extends Model
{
    protected $fillable = [
        'api_id',
        'is_favorite',
        'name', 
        'status', 
        'species', 
        'type',
        'gender',
        'image', 
        'url', 
        'episode'
    ];

    protected $casts = [
        'episode' => 'array',
        'is_favorite' => 'boolean',
    ];
}