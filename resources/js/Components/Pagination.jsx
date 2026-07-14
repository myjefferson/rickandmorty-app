import React from 'react';

export default function Pagination({ 
    currentPage, 
    lastPage, 
    onPageChange, 
    total = null,
    perPage = null,
    className = ''
}) {
    const getPageNumbers = () => {
        const pages = [];
        const current = currentPage;
        const last = lastPage;
        
        pages.push(1);
        
        if (current > 3) {
            pages.push('...');
        }
        
        for (let i = Math.max(2, current - 1); i <= Math.min(last - 1, current + 1); i++) {
            if (!pages.includes(i)) {
                pages.push(i);
            }
        }
        
        if (current < last - 2) {
            pages.push('...');
        }
        
        if (last > 1 && !pages.includes(last)) {
            pages.push(last);
        }
        
        return pages;
    };

    if (lastPage <= 1) {
        return null;
    }

    return (
        <div className={`flex flex-col items-center gap-3 ${className}`}>
            <div className="flex items-center gap-2 flex-wrap">
                <button
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                        currentPage === 1 
                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                            : 'bg-white border-2 border-gray-200 text-[#1E2838] hover:border-[#75F152] hover:bg-[#75F152] hover:bg-opacity-10 cursor-pointer'
                    }`}
                >
                    ← Anterior
                </button>

                {getPageNumbers().map((page, index) => (
                    <button
                        key={index}
                        onClick={() => typeof page === 'number' && onPageChange(page)}
                        disabled={page === '...'}
                        className={`min-w-[40px] h-10 rounded-lg font-medium transition-all ${
                            page === '...' 
                                ? 'bg-transparent cursor-default' 
                                : currentPage === page 
                                    ? 'bg-[#75F152] text-[#1E2838] border-2 border-[#75F152]' 
                                    : 'bg-white border-2 border-gray-200 text-[#1E2838] hover:border-[#75F152] hover:bg-[#75F152] hover:bg-opacity-10 cursor-pointer'
                        }`}
                    >
                        {page}
                    </button>
                ))}

                <button
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={currentPage === lastPage}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                        currentPage === lastPage 
                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                            : 'bg-white border-2 border-gray-200 text-[#1E2838] hover:border-[#75F152] hover:bg-[#75F152] hover:bg-opacity-10 cursor-pointer'
                    }`}
                >
                    Próximo →
                </button>
            </div>

            {(total !== null || perPage !== null) && (
                <div className="text-sm text-gray-600 bg-white px-4 py-2 rounded-lg shadow-sm">
                    {total !== null && perPage !== null && (
                        <span>Mostrando {Math.min(perPage * currentPage, total)} de {total} personagens</span>
                    )}
                    <span className="mx-2">•</span>
                    <span>Página {currentPage} de {lastPage}</span>
                </div>
            )}
        </div>
    );
}