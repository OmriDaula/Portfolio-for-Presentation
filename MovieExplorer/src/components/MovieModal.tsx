import React, { useEffect, useState } from 'react';
import { X, Star, Calendar, Clock, Globe } from 'lucide-react';
import { fetchMovieDetails } from '../api';
import { MovieDetails } from '../types';
import { useAppStore } from '../store';

interface Props {
    movieId: number | null;
    onClose: () => void;
}

export const MovieModal: React.FC<Props> = ({ movieId, onClose }) => {
    const [details, setDetails] = useState<MovieDetails | null>(null);
    const [loading, setLoading] = useState(false);
    const { rateMovie, getRating } = useAppStore();

    useEffect(() => {
        if (!movieId) return;
        setLoading(true);
        fetchMovieDetails(movieId)
            .then(setDetails)
            .catch(console.error)
            .finally(() => setLoading(false));
    }, [movieId]);

    if (!movieId) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" onClick={onClose} />

            <div className="bg-surface w-full max-w-4xl rounded-2xl shadow-2xl relative z-10 overflow-hidden flex flex-col md:flex-row max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-20 p-2 bg-black/50 hover:bg-black text-white rounded-full transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>

                {loading ? (
                    <div className="w-full h-96 flex justify-center items-center">
                        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
                    </div>
                ) : details ? (
                    <>
                        <div className="md:w-1/3 w-full shrink-0">
                            <img
                                src={details.poster_path ? `https://image.tmdb.org/t/p/w500${details.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Poster'}
                                alt={details.title}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <div className="p-6 md:p-8 flex-1 overflow-y-auto w-full relative">
                            {details.backdrop_path && (
                                <div
                                    className="absolute inset-0 opacity-10 pointer-events-none"
                                    style={{
                                        backgroundImage: `url(https://image.tmdb.org/t/p/w1280${details.backdrop_path})`,
                                        backgroundSize: 'cover',
                                        backgroundPosition: 'center',
                                    }}
                                />
                            )}
                            <div className="relative z-10">
                                <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-2">{details.title}</h2>
                                <div className="flex flex-wrap items-center gap-4 text-sm text-slate-300 mb-6 font-medium">
                                    <span className="flex items-center gap-1 bg-slate-800 px-2 py-1 rounded-md">
                                        <Calendar className="w-4 h-4" /> {details.release_date}
                                    </span>
                                    <span className="flex items-center gap-1 bg-slate-800 px-2 py-1 rounded-md">
                                        <Star className="w-4 h-4 text-accent fill-accent" /> {details.vote_average.toFixed(1)} ({details.vote_count})
                                    </span>
                                    <span className="flex items-center gap-1 bg-slate-800 px-2 py-1 rounded-md">
                                        <Clock className="w-4 h-4" /> {details.runtime} min
                                    </span>
                                    <span className="flex items-center gap-1 bg-slate-800 px-2 py-1 rounded-md uppercase">
                                        <Globe className="w-4 h-4" /> {details.original_language}
                                    </span>
                                </div>

                                <div className="flex gap-2 mb-6 flex-wrap">
                                    {details.genres.map(g => (
                                        <span key={g.id} className="text-xs px-3 py-1 bg-primary/20 text-primary border border-primary/30 rounded-full font-semibold">
                                            {g.name}
                                        </span>
                                    ))}
                                </div>

                                <h3 className="text-xl font-bold text-white mb-2">Overview</h3>
                                <p className="text-slate-300 leading-relaxed mb-8">{details.overview || 'No overview available.'}</p>

                                <div className="bg-slate-800/80 p-5 rounded-xl border border-slate-700">
                                    <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">Your Rating</h3>
                                    <div className="flex items-center gap-2">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <button
                                                key={star}
                                                onClick={() => rateMovie(details.id, star)}
                                                className={`transition-colors p-1 ${getRating(details.id) && getRating(details.id)! >= star ? 'text-accent' : 'text-slate-600 hover:text-slate-400'}`}
                                            >
                                                <Star className={`w-8 h-8 ${getRating(details.id) && getRating(details.id)! >= star ? 'fill-accent' : ''}`} />
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="p-8 text-center text-slate-400 w-full">Failed to load details.</div>
                )}
            </div>
        </div>
    );
};
