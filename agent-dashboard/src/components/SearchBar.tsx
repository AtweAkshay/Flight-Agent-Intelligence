import React, { useState } from 'react';
import { Search, Sparkles } from 'lucide-react';

interface SearchBarProps {
    onSearch: (query: string) => void;
    isLoading?: boolean;
}

export function SearchBar({ onSearch, isLoading }: SearchBarProps) {
    const [query, setQuery] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query);
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
            <form onSubmit={handleSubmit} className="relative flex items-center bg-white dark:bg-gray-800 rounded-lg shadow-xl overflow-hidden p-2 ring-1 ring-gray-900/5 dark:ring-white/10">
                <div className="pl-4 text-gray-400">
                    <Sparkles className="w-5 h-5" />
                </div>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Try 'Flights to Paris under $600'..."
                    className="w-full bg-transparent border-none focus:ring-0 px-4 py-3 text-lg text-gray-800 dark:text-white placeholder-gray-400 focus:outline-none"
                    disabled={isLoading}
                />
                <button
                    type="submit"
                    disabled={isLoading}
                    className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-6 py-2 rounded-md font-medium hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isLoading ? (
                        <span className="animate-spin">⏳</span>
                    ) : (
                        <>
                            <span>Search</span>
                            <Search className="w-4 h-4" />
                        </>
                    )}
                </button>
            </form>
        </div>
    );
}
