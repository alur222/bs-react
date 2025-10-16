import { useMemo } from 'react';
import type { Item, SortField, SortDirection } from '../types/Item';

interface UseItemFiltersProps {
  items: Item[];
  searchTerm: string;
  selectedCategory: string;
  sortField: SortField | null;
  sortDirection: SortDirection;
  showFavoritesOnly: boolean;
  favorites: Set<number>;
}

export const useItemFilters = ({
  items,
  searchTerm,
  selectedCategory,
  sortField,
  sortDirection,
  showFavoritesOnly,
  favorites
}: UseItemFiltersProps) => {
  const filteredAndSortedItems = useMemo(() => {
    // i need to copy the array to avoid mutating original
    let filtered = [...items];

    if (searchTerm.trim()) {
      // could have been regex but this is simpler
      const lowerSearchTerm = searchTerm.toLowerCase().trim();
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(lowerSearchTerm)
      );
    }

    if (selectedCategory) {
      filtered = filtered.filter(item => item.category === selectedCategory);
    }

    if (showFavoritesOnly) {
      filtered = filtered.filter(item => favorites.has(item.id));
    }

    if (sortField) {
      filtered.sort((a, b) => {
        const aValue = a[sortField];
        const bValue = b[sortField];
        
        const comparison = aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
        return sortDirection === 'asc' ? comparison : -comparison;
      });
    }

    return filtered;
  }, [items, searchTerm, selectedCategory, sortField, sortDirection, showFavoritesOnly, favorites]);

  const categories = useMemo(() => {
    const uniqueCategories = Array.from(new Set(items.map(item => item.category)));
    return uniqueCategories.sort();
  }, [items]);

  return {
    filteredItems: filteredAndSortedItems,
    categories
  };
};