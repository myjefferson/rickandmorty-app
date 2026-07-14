import { Link, usePage } from '@inertiajs/react';

export default function Layout({ children }) {
    const { flash } = usePage().props;

    return (
        <div className="min-h-screen bg-gray-100">
            <nav className="fixed top-0 z-50 w-full bg-[#1E2838] shadow-lg border-b-4 border-[#75F152]">
                <div className="container mx-auto px-4 py-3">
                    <div className="flex justify-between items-center">

                        <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition">
                            <img 
                                src="https://upload.wikimedia.org/wikipedia/commons/b/b1/Rick_and_Morty.svg"
                                alt="Rick and Morty"
                                className="h-10 md:h-12 w-auto"
                            />
                        </Link>

                        <div className="flex items-center gap-4">
                            <Link 
                                href="/" 
                                className="text-white hover:text-[#75F152] transition font-medium"
                            >
                                🏠 Personagens
                            </Link>
                            <Link 
                                href="/favorites" 
                                className="text-white hover:text-[#75F152] transition font-medium flex items-center gap-1"
                            >
                                ⭐ Favoritos
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Mensagens flash */}
            {flash?.success && (
                <div className="container mx-auto px-4 mt-4">
                    <div className="bg-[#75F152] bg-opacity-20 border-l-4 border-[#75F152] text-[#1E2838] p-4 rounded shadow">
                        <p className="font-medium">✅ {flash.success}</p>
                    </div>
                </div>
            )}
            {flash?.error && (
                <div className="container mx-auto px-4 mt-4">
                    <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded shadow">
                        <p className="font-medium">❌ {flash.error}</p>
                    </div>
                </div>
            )}

            {/* Conteúdo principal */}
            <main className="container mt-20 mx-auto px-4 py-8 min-h-screen">
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-[#1E2838] text-white py-6 mt-12 border-t-4 border-[#75F152]">
                <div className="container mx-auto px-4 text-center">
                    <p className="text-sm opacity-80">
                        © 2026 Rick and Morty Fan App • Desenvolvido com 💚 e 🧪 por <a href="https://github.com/myjefferson" target="_blank" className="text-[#75F152] hover:underline">Jefferson Carvalho</a>
                    </p>
                    <p className="text-xs opacity-60 mt-1">
                        Dados fornecidos pela API pública do Rick and Morty
                    </p>
                </div>
            </footer>
        </div>
    );
}