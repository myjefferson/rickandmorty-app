<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="csrf-token" content="{{ csrf_token() }}">
        <meta rel="shortcut icon" href="{{ asset('favicon.ico') }}" type="image/x-icon">
        
        {{-- Inertia --}}
        @inertiaHead

        {{-- Fonte do Google --}}
        <link href="https://fonts.googleapis.com/css2?family=Creepster&display=swap" rel="stylesheet">

        {{-- Vite: CSS e JS --}}
        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.jsx'])
    </head>
    <body>
        @inertia
    </body>
</html>