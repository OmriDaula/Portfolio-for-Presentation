import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { MovieCard } from './components/MovieCard';
import { MovieModal } from './components/MovieModal';
import { fetchPopularMovies, searchMovies } from './api';
import { ApiKeyModal } from './components/ApiKeyModal';
import { Movie } from './types';
import { useAppStore } from './store';

function App() {
    const [view, setView] = useState<'search' | 'favorites'>('search');
    const [query, setQuery] = useState('');
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [selectedMovieId, setSelectedMovieId] = useState<number | null>(null);

    const { favorites, apiKey } = useAppStore();
    const hasKey = !!(apiKey || import.meta.env.VITE_TMDB_API_KEY);

    useEffect(() => {
        if (!hasKey) {
            setError('TMDB API Key missing. Please provide your TMDB API key to continue.');
            return;
        }

        const loadMovies = async () => {
            setLoading(true);
            setError(null);
            try {
                if (query.trim()) {
                    const results = await searchMovies(query);
                    setMovies(results);
                } else {
                    const popular = await fetchPopularMovies();
                    setMovies(popular);
                }
            } catch (err: any) {
                if (err.message === 'API key missing') {
                    setError('TMDB API Key missing. Please add VITE_TMDB_API_KEY to your .env file.');
                } else {
                    setError('Failed to fetch movies. Please try again later.');
                }
            } finally {
                setLoading(false);
            }
        };

        const timeoutId = setTimeout(loadMovies, 500);
        return () => clearTimeout(timeoutId);
    }, [query, apiKey, hasKey]);

    const displayedMovies = view === 'favorites' ? favorites : movies;

    return (
        <div className="min-h-screen pb-12">
            <ApiKeyModal />
            <Header view={view} setView={setView} query={query} setQuery={setQuery} />

            <main className="max-w-7xl mx-auto px-4">
                {view === 'search' && !query && (
                    <h2 className="text-2xl font-bold text-white mb-6">Trending Movies</h2>
                )}
                {view === 'favorites' && (
                    <h2 className="text-2xl font-bold text-white mb-6">Your Favorites</h2>
                )}
                {view === 'search' && query && (
                    <h2 className="text-2xl font-bold text-white mb-6">Search Results for "{query}"</h2>
                )}

                {error ? (
                    <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-6 text-center text-red-400">
                        {error}
                    </div>
                ) : loading ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                        {[...Array(10)].map((_, i) => (
                            <div key={i} className="animate-pulse bg-slate-800 rounded-2xl aspect-[2/3] w-full" />
                        ))}
                    </div>
                ) : displayedMovies.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                        {displayedMovies.map(movie => (
                            <MovieCard key={movie.id} movie={movie} onClick={setSelectedMovieId} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center text-slate-400 py-20 bg-slate-800/20 rounded-2xl border border-slate-700/50 border-dashed">
                        {view === 'favorites' ? "You haven't added any favorites yet." : "No movies found."}
                    </div>
                )}
            </main>

            {selectedMovieId && (
                <MovieModal
                    movieId={selectedMovieId}
                    onClose={() => setSelectedMovieId(null)}
                />
            )}
        </div>
    );
}

export default App;
