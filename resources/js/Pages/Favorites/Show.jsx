import { useState } from 'react';
import { Link, router } from '@inertiajs/react';

export default function FavoriteShow({ 
    character, is_favorite: 
    initialIsFavorite 
}) {
    const [isFavorite, setIsFavorite] = useState(initialIsFavorite || false);
    const [favoriting, setFavoriting] = useState(false);

    const toggleFavorite = () => {
        if (favoriting) return;
        
        setFavoriting(true);

        router.post('/favorites/toggle', 
            { api_id: character.id },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setIsFavorite(!isFavorite);
                    setFavoriting(false);
                },
                onError: () => {
                    setFavoriting(false);
                }
            }
        );
    };

    return (
        <div>
            <div className="flex justify-center w-full">
                <Link 
                    href="/favorites" 
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#1E2838] text-white hover:bg-[#2a3a4a] rounded-lg transition font-medium text-sm mb-6"
                >
                    ← Voltar para favoritos
                </Link>
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
                <div className="grid md:grid-cols-2 gap-0">
                    <div className="relative bg-[#1E2838] flex items-center justify-center p-8">
                        <img 
                            src={character.image} 
                            alt={character.name} 
                            className="w-full max-w-md rounded-xl shadow-2xl border-4 border-[#75F152]"
                        />
                        <span className={`absolute top-4 right-4 px-4 py-2 rounded-full text-sm font-semibold shadow-lg ${
                            isFavorite 
                                ? 'bg-[#75F152] text-[#1E2838]' 
                                : 'bg-gray-600 text-white'
                        }`}>
                            {isFavorite ? '⭐ Favorito' : '☆ Não favorito'}
                        </span>
                    </div>

                    <div className="p-8 flex flex-col">
                        <div className="flex-1">
                            <h1 className="text-4xl font-bold text-[#1E2838] mb-4">
                                {character.name}
                            </h1>
                            
                            <div className="space-y-4">
                                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                    <span className="text-xl">📊</span>
                                    <div>
                                        <span className="text-sm text-gray-500">Status</span>
                                        <p className="font-semibold text-[#1E2838] flex items-center gap-2">
                                            <span className={`inline-block w-3 h-3 rounded-full ${
                                                character.status === 'Alive' ? 'bg-green-500' :
                                                character.status === 'Dead' ? 'bg-red-500' :
                                                'bg-gray-500'
                                            }`}></span>
                                            {character.status}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                    <span className="text-xl">🔬</span>
                                    <div>
                                        <span className="text-sm text-gray-500">Espécie</span>
                                        <p className="font-semibold text-[#1E2838]">{character.species}</p>
                                    </div>
                                </div>

                                {character.type && (
                                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                        <span className="text-xl">🧬</span>
                                        <div>
                                            <span className="text-sm text-gray-500">Tipo</span>
                                            <p className="font-semibold text-[#1E2838]">{character.type}</p>
                                        </div>
                                    </div>
                                )}

                                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                    <span className="text-xl">⚧️</span>
                                    <div>
                                        <span className="text-sm text-gray-500">Gênero</span>
                                        <p className="font-semibold text-[#1E2838]">{character.gender}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                    <span className="text-xl">📺</span>
                                    <div>
                                        <span className="text-sm text-gray-500">Episódios</span>
                                        <p className="font-semibold text-[#1E2838]">{character.episode?.length || 0} episódios</p>
                                    </div>
                                </div>
                                
                                {character.created && (
                                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                        <span className="text-xl">📅</span>
                                        <div>
                                            <span className="text-sm text-gray-500">Criado em</span>
                                            <p className="font-semibold text-[#1E2838]">
                                                {new Date(character.created).toLocaleDateString('pt-BR')}
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="mt-6 pt-6 border-t border-gray-200">
                            <button
                                onClick={toggleFavorite}
                                disabled={favoriting}
                                className={`w-full py-3 rounded-lg font-medium transition-all text-lg cursor-pointer ${
                                    isFavorite 
                                        ? 'bg-[#1E2838] text-white hover:bg-[#2a3a4a]' 
                                        : 'bg-[#75F152] text-[#1E2838] hover:bg-[#66d948]'
                                } ${favoriting ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                                {favoriting ? '⏳ Processando...' : (isFavorite ? '⭐ Remover dos favoritos' : '☆ Adicionar aos favoritos')}
                            </button>
                            
                            {isFavorite && (
                                <Link 
                                    href="/favorites" 
                                    className="block mt-3 text-center text-sm text-[#1E2838] hover:text-[#75F152] transition font-medium"
                                >
                                    📋 Ver todos os favoritos
                                </Link>
                            )}
                        </div>

                    </div>
                </div>
            </div>
            <div className="mt-6 text-center">
                <Link 
                    href="/" 
                    className="text-[#1E2838] hover:text-[#3eb31e] hover:underline transition font-medium"
                >
                    ← Ver todos os personagens
                </Link>
            </div>
        </div>
    );
}