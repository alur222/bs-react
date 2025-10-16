import { useState, useEffect } from 'react';

const FAVORITES_KEY = 'item-favorites';

const loadFavoritesFromStorage = (): Set<number> => {
  try {
    console.log('Loading favorites from localStorage...');
    const stored = localStorage.getItem(FAVORITES_KEY);
    console.log('Stored value:', stored);

    if (stored) {
      const favoriteIds = JSON.parse(stored) as number[];
      console.log('Parsed favorite IDs:', favoriteIds);
      return new Set(favoriteIds);
    }
    console.log('No stored favorites found');
    return new Set();
  } catch (error) {
    console.error('Failed to load favorites:', error);
    return new Set();
  }
};

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<Set<number>>(() => loadFavoritesFromStorage());

  useEffect(() => {
    try {
      const favoriteIds = Array.from(favorites);
      console.log('Saving favorites to localStorage:', favoriteIds);
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteIds));
      console.log('Favorites saved successfully');

      const verification = localStorage.getItem(FAVORITES_KEY);
      console.log('Verification - stored value:', verification);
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