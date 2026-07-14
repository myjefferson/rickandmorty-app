import { useState } from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import Pagination from '@/Components/Pagination';
import Loading from '@/Components/Loading';

export default function Index() {
    const { characters: initialCharacters, filters: initialFilters } = usePage().props;
    
    const [characters, setCharacters] = useState(initialCharacters?.data || []);
    const [meta, setMeta] = useState({
        current_page: initialCharacters?.current_page || 1,
        last_page: initialCharacters?.last_page || 1,
        per_page: initialCharacters?.per_page || 20,
        total: initialCharacters?.total || 0,
    });
    const [filters, setFilters] = useState(initialFilters || {
        name: '',
        status: '',
        species: '',
        gender: '',
    });
    const [favoriting, setFavoriting] = useState({});
    const [loading, setLoading] = useState(false);

    const fetchCharacters = (params = {}) => {
        setLoading(true);
        
        router.get('/', params, {
            preserveState: true,
            preserveScroll: true,
            only: ['characters', 'filters'],
            onSuccess: (page) => {
                const data = page.props.characters;
                setCharacters(data?.data || []);
                setMeta({
                    current_page: data?.current_page || 1,
                    last_page: data?.last_page || 1,
                    per_page: data?.per_page || 20,
                    total: data?.total || 0,
                });
                setLoading(false);
            },
            onError: () => {
                setLoading(false);
            }
        });
    };

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        const newFilters = { ...filters, [name]: value };
        setFilters(newFilters);
        
        fetchCharacters({ ...newFilters, page: 1 });
    };

    const clearFilters = () => {
        const emptyFilters = {
            name: '',
            status: '',
            species: '',
            gender: '',
        };
        setFilters(emptyFilters);
        fetchCharacters({ ...emptyFilters, page: 1 });
    };

    const goToPage = (page) => {
        if (page < 1 || page > meta.last_page) return;
        fetchCharacters({ ...filters, page });
    };

    const toggleFavorite = (apiId) => {
        if (favoriting[apiId]) return;
        
        setFavoriting(prev => ({ ...prev, [apiId]: true }));

        router.post('/favorites/toggle', 
            { api_id: apiId },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setCharacters(prev =>
                        prev.map(c =>
                            c.id === apiId ? { ...c, is_favorite: !c.is_favorite } : c
                        )
                    );
                    setFavoriting(prev => ({ ...prev, [apiId]: false }));
                },
                onError: () => {
                    setFavoriting(prev => ({ ...prev, [apiId]: false }));
                }
            }
        );
    };

    const statusOptions = [
        { value: '', label: 'Todos os Status' },
        { value: 'Alive', label: '🟢 Vivo' },
        { value: 'Dead', label: '🔴 Morto' },
        { value: 'unknown', label: '❓ Desconhecido' },
    ];

    const speciesOptions = [
        { value: '', label: 'Todas as Espécies' },
        { value: 'Human', label: '🧑 Humano' },
        { value: 'Alien', label: '👽 Alien' },
        { value: 'Humanoid', label: '🤖 Humanóide' },
        { value: 'Poopybutthole', label: '💩 Poopybutthole' },
        { value: 'Mythological Creature', label: '🐉 Criatura Mitológica' },
        { value: 'Animal', label: '🐾 Animal' },
        { value: 'Disease', label: '🦠 Doença' },
        { value: 'Robot', label: '🤖 Robô' },
        { value: 'Cronenberg', label: '🧬 Cronenberg' },
        { value: 'unknown', label: '❓ Desconhecido' },
    ];

    const genderOptions = [
        { value: '', label: 'Todos os Gêneros' },
        { value: 'Male', label: '👨 Masculino' },
        { value: 'Female', label: '👩 Feminino' },
        { value: 'Genderless', label: '⚪ Sem Gênero' },
        { value: 'unknown', label: '❓ Desconhecido' },
    ];

    return (
        <div>
            <div className="mb-8 text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-[#1E2838]">
                    Personagens
                    <span className="block text-sm font-normal text-gray-600 mt-2">
                        Explore o universo de Rick and Morty
                    </span>
                </h1>
            </div>

            <div className="bg-white shadow-lg rounded-xl p-6 mb-8 border border-gray-200">                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Nome
                        </label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Buscar por nome..."
                            value={filters.name}
                            onChange={handleFilterChange}
                            className="w-full border-2 border-gray-200 p-2 rounded-lg focus:border-[#75F152] focus:ring-2 focus:ring-[#75F152] focus:ring-opacity-50 transition outline-none"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Status
                        </label>
                        <select
                            name="status"
                            value={filters.status}
                            onChange={handleFilterChange}
                            className="w-full border-2 border-gray-200 p-2 rounded-lg focus:border-[#75F152] focus:ring-2 focus:ring-[#75F152] focus:ring-opacity-50 transition outline-none bg-white"
                        >
                            {statusOptions.map(option => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Espécie
                        </label>
                        <select
                            name="species"
                            value={filters.species}
                            onChange={handleFilterChange}
                            className="w-full border-2 border-gray-200 p-2 rounded-lg focus:border-[#75F152] focus:ring-2 focus:ring-[#75F152] focus:ring-opacity-50 transition outline-none bg-white"
                        >
                            {speciesOptions.map(option => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Gênero
                        </label>
                        <select
                            name="gender"
                            value={filters.gender}
                            onChange={handleFilterChange}
                            className="w-full border-2 border-gray-200 p-2 rounded-lg focus:border-[#75F152] focus:ring-2 focus:ring-[#75F152] focus:ring-opacity-50 transition outline-none bg-white"
                        >
                            {genderOptions.map(option => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </div>

                </div>
                <div className="flex items-end w-full justify-center mt-5">
                    <button
                        onClick={clearFilters}
                        className="max-w-max text-sm text-[#2a3a4a] hover:underline rounded-lg transition font-medium cursor-pointer"
                    >
                        🗑️ Limpar filtros
                    </button>
                </div>

                {(filters.name || filters.status || filters.species || filters.gender) && (
                    <div className="mt-4 pt-4 border-t border-gray-200 flex flex-wrap gap-2">
                        <span className="text-sm text-gray-600">Filtros ativos:</span>
                        {filters.name && (
                            <span className="inline-flex items-center gap-1 bg-[#75F152] bg-opacity-20 text-[#1E2838] px-3 py-1 rounded-full text-sm">
                                Nome: {filters.name}
                                <button 
                                    onClick={() => {
                                        const newFilters = { ...filters, name: '' };
                                        setFilters(newFilters);
                                        fetchCharacters({ ...newFilters, page: 1 });
                                    }}
                                    className="hover:text-red-500"
                                >
                                    ×
                                </button>
                            </span>
                        )}
                        {filters.status && (
                            <span className="inline-flex items-center gap-1 bg-[#75F152] bg-opacity-20 text-[#1E2838] px-3 py-1 rounded-full text-sm">
                                Status: {filters.status}
                                <button 
                                    onClick={() => {
                                        const newFilters = { ...filters, status: '' };
                                        setFilters(newFilters);
                                        fetchCharacters({ ...newFilters, page: 1 });
                                    }}
                                    className="hover:text-red-500"
                                >
                                    ×
                                </button>
                            </span>
                        )}
                        {filters.species && (
                            <span className="inline-flex items-center gap-1 bg-[#75F152] bg-opacity-20 text-[#1E2838] px-3 py-1 rounded-full text-sm">
                                Espécie: {filters.species}
                                <button 
                                    onClick={() => {
                                        const newFilters = { ...filters, species: '' };
                                        setFilters(newFilters);
                                        fetchCharacters({ ...newFilters, page: 1 });
                                    }}
                                    className="hover:text-red-500"
                                >
                                    ×
                                </button>
                            </span>
                        )}
                        {filters.gender && (
                            <span className="inline-flex items-center gap-1 bg-[#75F152] bg-opacity-20 text-[#1E2838] px-3 py-1 rounded-full text-sm">
                                Gênero: {filters.gender}
                                <button 
                                    onClick={() => {
                                        const newFilters = { ...filters, gender: '' };
                                        setFilters(newFilters);
                                        fetchCharacters({ ...newFilters, page: 1 });
                                    }}
                                    className="hover:text-red-500"
                                >
                                    ×
                                </button>
                            </span>
                        )}
                    </div>
                )}
            </div>

            {loading && <Loading message="Carregando personagens..." size="lg" />}

            {!loading && characters.length === 0 && (
                <div className="text-center py-20 bg-white rounded-xl shadow">
                    <p className="text-6xl mb-4">🔍</p>
                    <p className="text-2xl text-gray-400">Nenhum personagem encontrado</p>
                    <p className="text-gray-500 mt-2">Tente ajustar seus filtros ou ir para outra página</p>
                </div>
            )}

            {!loading && characters.length > 0 && (
                <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {characters.map(char => (
                            <div 
                                key={char.id} 
                                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
                            >
                                <Link href={`/characters/${char.id}`}>
                                    <div className="relative">
                                        <img 
                                            src={char.image} 
                                            alt={char.name} 
                                            className="w-full h-56 object-cover"
                                        />
                                        {/* Badge de status */}
                                        <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold text-white shadow-lg ${
                                            char.status === 'Alive' ? 'bg-green-500' :
                                            char.status === 'Dead' ? 'bg-red-500' :
                                            'bg-gray-500'
                                        }`}>
                                            {char.status}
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
                                <div className="px-4 pb-4">
                                    <button
                                        onClick={() => toggleFavorite(char.id)}
                                        disabled={favoriting[char.id]}
                                        className={`w-full py-2 rounded-lg font-medium transition-all cursor-pointer ${
                                            char.is_favorite 
                                                ? 'bg-[#1E2838] text-white hover:bg-[#2a3a4a]' 
                                                : 'bg-[#75F152] text-[#1E2838] hover:bg-[#66d948]'
                                        } ${favoriting[char.id] ? 'opacity-50 cursor-not-allowed' : ''}`}
                                    >
                                        {favoriting[char.id] ? '⏳ Processando...' : (char.is_favorite ? '⭐ Favorito' : '☆ Adicionar aos Favoritos')}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <Pagination
                        currentPage={meta.current_page}
                        lastPage={meta.last_page}
                        onPageChange={goToPage}
                        total={meta.total}
                        perPage={meta.per_page}
                        className="mt-8"
                    />
                </>
            )}
        </div>
    );
}