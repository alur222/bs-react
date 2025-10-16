import type { SortField, SortDirection } from '../types/Item';

interface SearchAndFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  categories: string[];
  sortField: SortField | null;
  sortDirection: SortDirection;
  onSortChange: (field: SortField) => void;
  showFavoritesOnly: boolean;
  onShowFavoritesChange: (show: boolean) => void;
}

export const SearchAndFilters = ({
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  categories,
  sortField,
  sortDirection,
  onSortChange,
  showFavoritesOnly,
  onShowFavoritesChange
}: SearchAndFiltersProps) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg mb-6">
      <div className="flex flex-wrap gap-4 mb-5">
        <div className="flex-1 min-w-64">
          <input
            type="text"
            placeholder="Search items..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-base transition-colors focus:outline-none focus:border-blue-400"
          />
        </div>
        
        <div className="min-w-52">
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-base bg-white cursor-pointer transition-colors focus:outline-none focus:border-blue-400"
          >
            <option value="">All Categories</option>
            {categories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-wrap justify-between items-center gap-4 pt-4">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="font-semibold text-gray-600">Sort by:</span>
          <button
            className={`px-4 py-2 border-2 rounded-md text-sm font-medium transition-all ${
              sortField === 'price' 
                ? 'bg-blue-500 text-white border-blue-500' 
                : 'bg-white border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => onSortChange('price')}
          >
            Price {sortField === 'price' && (sortDirection === 'asc' ? '↑' : '↓')}
          </button>
          <button
            className={`px-4 py-2 border-2 rounded-md text-sm font-medium transition-all ${
              sortField === 'rating' 
                ? 'bg-blue-500 text-white border-blue-500' 
                : 'bg-white border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => onSortChange('rating')}
          >
            Rating {sortField === 'rating' && (sortDirection === 'asc' ? '↑' : '↓')}
          </button>
        </div>

        <div className="flex items-center">
          <label className="flex items-center gap-2 cursor-pointer font-medium text-gray-600">
            <input
              type="checkbox"
              checked={showFavoritesOnly}
              onChange={(e) => onShowFavoritesChange(e.target.checked)}
              className="w-5 h-5 cursor-pointer"
            />
            Show favorites only
          </label>
        </div>
      </div>
    </div>
  );
};