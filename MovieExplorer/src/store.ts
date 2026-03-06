import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Movie } from './types';

interface AppState {
    apiKey: string | null;
    setApiKey: (key: string | null) => void;
    favorites: Movie[];
    ratings: Record<number, number>;
    toggleFavorite: (movie: Movie) => void;
    isFavorite: (id: number) => boolean;
    rateMovie: (id: number, rating: number) => void;
    getRating: (id: number) => number | undefined;
}

export const useAppStore = create<AppState>()(
    persist(
        (set, get) => ({
            apiKey: null,
            setApiKey: (key) => set({ apiKey: key }),
            favorites: [],
            ratings: {},
            toggleFavorite: (movie) => {
                const currentFavorites = get().favorites;
                const exists = currentFavorites.some((m) => m.id === movie.id);
                set({
                    favorites: exists
                        ? currentFavorites.filter((m) => m.id !== movie.id)
                        : [...currentFavorites, movie],
                });
            },
            isFavorite: (id) => get().favorites.some((m) => m.id === id),
            rateMovie: (id, rating) => {
                set((state) => ({
                    ratings: { ...state.ratings, [id]: rating },
                }));
            },
            getRating: (id) => get().ratings[id],
        }),
        {
            name: 'movie-explorer-storage',
        }
    )
);
