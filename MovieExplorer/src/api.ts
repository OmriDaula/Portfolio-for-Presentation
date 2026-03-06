import { Movie, MovieDetails } from './types';
import { useAppStore } from './store';

const BASE_URL = 'https://api.themoviedb.org/3';

const getApiKey = () => useAppStore.getState().apiKey || import.meta.env.VITE_TMDB_API_KEY || '';

export const fetchPopularMovies = async (): Promise<Movie[]> => {
    const API_KEY = getApiKey();
    if (!API_KEY) throw new Error('API key missing');
    const res = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
    if (!res.ok) throw new Error('Failed to fetch movies');
    const data = await res.json();
    return data.results;
};

export const searchMovies = async (query: string): Promise<Movie[]> => {
    const API_KEY = getApiKey();
    if (!API_KEY) throw new Error('API key missing');
    const res = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`);
    if (!res.ok) throw new Error('Failed to search movies');
    const data = await res.json();
    return data.results;
};

export const fetchMovieDetails = async (id: number): Promise<MovieDetails> => {
    const API_KEY = getApiKey();
    if (!API_KEY) throw new Error('API key missing');
    const res = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`);
    if (!res.ok) throw new Error('Failed to fetch movie details');
    return res.json();
};
