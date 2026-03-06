import React from 'react';
import { Star, Heart } from 'lucide-react';
import { Movie } from '../types';
import { useAppStore } from '../store';

interface Props {
    movie: Movie;
    onClick: (id: number) => void;
}

export const MovieCard: React.FC<Props> = ({ movie, onClick }) => {
    const { isFavorite, toggleFavorite } = useAppStore();
    const favorite = isFavorite(movie.id);

    return (
        <div
            className="group relative rounded-2xl overflow-hidden bg-surface shadow-lg hover:shadow-primary/20 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            onClick={() => onClick(movie.id)}
        >
            <div className="aspect-[2/3] w-full overflow-hidden bg-slate-800 relative">
                {movie.poster_path ? (
                    <img
                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                        alt={movie.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-500">No Image</div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(movie);
                    }}
                    className="absolute top-3 right-3 p-2 bg-black/40 backdrop-blur-sm rounded-full text-white/80 hover:text-red-500 transition-colors z-10"
                >
                    <Heart className={`w-5 h-5 ${favorite ? 'fill-red-500 text-red-500' : ''}`} />
                </button>
            </div>

            <div className="p-4">
                <h3 className="font-bold text-lg leading-tight truncate text-slate-100 mb-2" title={movie.title}>
                    {movie.title}
                </h3>
                <div className="flex items-center justify-between text-sm text-slate-400 font-medium">
                    <span>{movie.release_date?.split('-')[0] || 'N/A'}</span>
                    <div className="flex items-center gap-1 text-accent">
                        <Star className="w-4 h-4 fill-accent" />
                        <span>{movie.vote_average.toFixed(1)}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};
