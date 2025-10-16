import { useState, useEffect } from 'react';

const FAVORITES_KEY = 'item-favorites';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<Set<number>>(new Set());

  useEffect(() => {
    try {
      const stored = localStorage.getItem(FAVORITES_KEY);
      if (stored) {
        // try {
        //   const favoriteIds = JSON.parse(stored) as number[];
        // } catch (err) {
        //   console.error('Failed to parse favorites from localStorage:', err);
        // }
        const favoriteIds = JSON.parse(stored) as number[];
        setFavorites(new Set(favoriteIds));
      }
    } catch (error) {
      console.error('Failed to load favorites from localStorage:', error);
    }
  }, []);

  useEffect(() => {
    try {
      const favoriteIds = Array.from(favorites);
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteIds));
    } catch (error) {
      console.error('Failed to save favorites to localStorage:', error);
    }
  }, [favorites]);

  const toggleFavorite = (id: number) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(id)) {
        newFavorites.delete(id);
      } else {
        newFavorites.add(id);
      }
      return newFavorites;
    });
  };

  const isFavorite = (id: number) => favorites.has(id);

  return {
    favorites,
    toggleFavorite,
    isFavorite
  };
};