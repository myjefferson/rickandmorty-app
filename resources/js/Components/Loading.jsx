import React from 'react';

export default function Loading({ 
    message = 'Carregando personagens...',
    size = 'md',
    fullScreen = false,
    className = ''
}) {
    const sizeClasses = {
        sm: 'w-8 h-8',
        md: 'w-12 h-12',
        lg: 'w-16 h-16',
        xl: 'w-20 h-20'
    };

    const spinnerSize = sizeClasses[size] || sizeClasses.md;

    return (
        <div className={`flex flex-col items-center justify-center gap-4 ${fullScreen ? 'min-h-screen' : 'py-20'} ${className}`}>
            <div className="relative">
                <div className={`${spinnerSize} border-4 border-[#75F152] border-t-transparent rounded-full animate-spin`}></div>
            </div>
            
            <div className="flex flex-col items-center gap-2">
                <p className="text-[#1E2838] font-medium text-center">
                    {message}
                </p> 
            </div>
        </div>
    );
}