import { useState } from 'react';
import { useItems } from '../hooks/useItems';
import { useFavorites } from '../hooks/useFavorites';
import { useDebounce } from '../hooks/useDebounce';
import { useItemFilters } from '../hooks/useItemFilters';
import { ItemCard } from './ItemCard';
import { SearchAndFilters } from './SearchAndFilters';
import type { SortField, SortDirection } from '../types/Item';

export const ItemList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortField, setSortField] = useState<SortField | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  const debouncedSearchTerm = useDebounce(searchTerm, 300);
  const { items, loading, error } = useItems();
  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  const { filteredItems, categories } = useItemFilters({
    items,
    searchTerm: debouncedSearchTerm,
    selectedCategory,
    sortField,
    sortDirection,
    showFavoritesOnly,
    favorites
  });

  const handleSortChange = (field: SortField) => {
    // i need to find a way to switch between sort by or sort type.
    // for example, if user clicks "Sort by rating" again, it should toggle asc/desc
    // but if user clicks "Sort by price", it should switch to that field and reset to asc
    if (sortField === field) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto p-5">
        <div className="text-center py-16">
          <p className="text-gray-600">Loading items...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-6xl mx-auto p-5">
        <div className="text-center py-16">
          <p className="text-red-500">Error loading items: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto p-5">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-3">
            Items List
          </h1>
        </header>

        <SearchAndFilters
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          categories={categories}
          sortField={sortField}
          sortDirection={sortDirection}
          onSortChange={handleSortChange}
          showFavoritesOnly={showFavoritesOnly}
          onShowFavoritesChange={setShowFavoritesOnly}
        />

        <div className="mb-5">
          <p className="text-gray-500 font-medium">
            {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'} found
            {showFavoritesOnly && ' in favorites'}
          </p>
        </div>

        {filteredItems.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">
              {showFavoritesOnly 
                ? "No favorite items found. Start by marking some items as favorites!"
                : "No items match your search criteria. Try adjusting your filters."
              }
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredItems.map(item => (
              <ItemCard
                key={item.id}
                item={item}
                isFavorite={isFavorite(item.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};