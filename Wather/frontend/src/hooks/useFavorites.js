import { useState, useEffect, useCallback } from 'react';
import { favoritesAPI } from '../services/api';

export default function useFavorites() {
    const [favorites, setFavorites] = useState([]);

    useEffect(() => {
        loadFavorites();
    }, []);

    const loadFavorites = async () => {
        try {
            const data = await favoritesAPI.getAll();
            setFavorites(data);
        } catch (err) {
            console.error('Failed to load favorites:', err);
        }
    };

    const addFavorite = useCallback(async (cityData) => {
        try {
            const fav = await favoritesAPI.add(cityData);
            setFavorites(prev => [fav, ...prev]);
        } catch (err) {
            console.error('Failed to add favorite:', err);
        }
    }, []);

    const removeFavorite = useCallback(async (id) => {
        try {
            await favoritesAPI.remove(id);
            setFavorites(prev => prev.filter(f => f.id !== id));
        } catch (err) {
            console.error('Failed to remove favorite:', err);
        }
    }, []);

    const isFavorite = useCallback((city, country) => {
        return favorites.some(
            f => f.city_name.toLowerCase() === city.toLowerCase() &&
                f.country_code === country
        );
    }, [favorites]);

    return { favorites, addFavorite, removeFavorite, isFavorite };
}
