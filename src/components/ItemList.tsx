import { useState } from 'react';
import { useItems } from '../hooks/useItems';
import { ItemCard } from './ItemCard';

export const ItemList = () => {
  const { items, loading, error } = useItems();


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

        <div className="mb-5">
          <p className="text-gray-500 font-medium">
            {items.length} {items.length === 1 ? 'item' : 'items'} found
          </p>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">
              {showFavoritesOnly 
                ? "No favorite items found... Start by marking some items as favorites!"
                : "No items match your search criteria. Try adjusting your filters."
              }
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {items.map(item => (
              <ItemCard
                key={item.id}
                item={item}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};