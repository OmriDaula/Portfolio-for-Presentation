import React from 'react';
import { Film, Heart, Search } from 'lucide-react';

interface HeaderProps {
    view: 'search' | 'favorites';
    setView: (view: 'search' | 'favorites') => void;
    query: string;
    setQuery: (val: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ view, setView, query, setQuery }) => {
    return (
        <header className="sticky top-0 z-40 w-full glass-panel border-b-0 border-x-0 border-t-0 p-4 mb-8">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                <div
                    className="flex items-center gap-2 text-2xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 cursor-pointer"
                    onClick={() => setView('search')}
                >
                    <Film className="w-8 h-8 text-blue-500" />
                    CineScope
                </div>

                <div className="flex-1 w-full max-w-xl relative">
                    <input
                        type="text"
                        placeholder="Search for movies..."
                        value={query}
                        onChange={(e) => {
                            setQuery(e.target.value);
                            setView('search');
                        }}
                        className="w-full bg-slate-800/50 border border-slate-600 rounded-full py-2.5 px-12 text-gray-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-inner"
                    />
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                </div>

                <nav className="flex gap-4">
                    <button
                        onClick={() => setView('search')}
                        className={`font-medium transition-colors hover:text-white ${view === 'search' ? 'text-primary' : 'text-slate-400'}`}
                    >
                        Discover
                    </button>
                    <button
                        onClick={() => setView('favorites')}
                        className={`font-medium flex items-center gap-1 transition-colors hover:text-white ${view === 'favorites' ? 'text-red-500' : 'text-slate-400'}`}
                    >
                        <Heart className="w-4 h-4" /> Favorites
                    </button>
                </nav>
            </div>
        </header>
    );
};
