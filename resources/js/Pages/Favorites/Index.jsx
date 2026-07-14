import { Link } from '@inertiajs/react';
import Pagination from '@/Components/Pagination';

export default function FavoritesIndex({ favorites }) {
    const goToPage = (page) => {
        window.location.href = `/favorites?page=${page}`;
    };

    return (
        <div>
            <div className="mb-8 text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-[#1E2838]">
                    Meus Favoritos
                    <span className="block text-sm font-normal text-gray-600 mt-2">
                        Seus personagens favoritos de Rick and Morty
                    </span>
                </h1>
            </div>

            <div className="bg-white shadow-lg rounded-xl p-4 mb-6 border border-gray-200">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <span className="text-[#1E2838] font-medium">
                            <span className="text-[#75F152]">⭐</span> Total de favoritos: <span className="font-bold text-[#75F152]">{favorites.total || 0}</span>
                        </span>
                    </div>
                    <Link 
                        href="/" 
                        className="px-4 py-2 bg-[#1E2838] text-white hover:bg-[#2a3a4a] rounded-lg transition font-medium text-sm"
                    >
                        ← Voltar para lista
                    </Link>
                </div>
            </div>

            {favorites.data.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-xl shadow">
                    <p className="text-6xl mb-4">💔</p>
                    <p className="text-2xl text-gray-400">Nenhum favorito ainda</p>
                    <p className="text-gray-500 mt-2">
                        Explore os personagens e <Link href="/" className="text-[#3eb31e] hover:underline font-medium">adicione seus favoritos</Link>
                    </p>
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {favorites.data.map(char => (
                            <div 
                                key={char.id} 
                                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
                            >
                                <Link href={`/favorites/${char.id}`}>
                                    <div className="relative">
                                        <img 
                                            src={char.image} 
                                            alt={char.name} 
                                            className="w-full h-56 object-cover"
                                        />
                                        <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold text-white shadow-lg ${
                                            char.status === 'Alive' ? 'bg-green-500' :
                                            char.status === 'Dead' ? 'bg-red-500' :
                                            'bg-gray-500'
                                        }`}>
                                            {char.status}
                                        </span>
                                        <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-[#75F152] text-[#1E2838] shadow-lg">
                                            ⭐ Favorito
                                        </span>
                                    </div>
                                    <div className="p-4">
                                        <h2 className="font-bold text-lg truncate text-[#1E2838]">
                                            {char.name}
                                        </h2>
                                        <div className="mt-2 space-y-1 text-sm text-gray-600">
                                            <p>🔬 {char.species}</p>
                                            <p>⚧️ {char.gender}</p>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>

                    <Pagination
                        currentPage={favorites.current_page}
                        lastPage={favorites.last_page}
                        onPageChange={goToPage}
                        total={favorites.total}
                        perPage={favorites.per_page}
                        className="mt-8"
                    />
                </>
            )}
        </div>
    );
}