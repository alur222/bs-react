import type { Item } from '../types/Item';

interface ItemCardProps {
  item: Item;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
}

export const ItemCard = ({ item, isFavorite, onToggleFavorite }: ItemCardProps) => {
  const handleFavoriteClick = () => {
    onToggleFavorite(item.id);
  };


  return (
    <div className="bg-white rounded-xl p-5 shadow-lg hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-semibold text-gray-800 leading-tight flex-1 mr-2">
          {item.name}
        </h3>
        <button 
          className={`text-2xl transition-all duration-200 hover:scale-110 leading-none ${
            isFavorite ? 'text-red-500' : 'text-gray-300'
          }`}
          onClick={handleFavoriteClick}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
      </div>
      
      <div className="flex justify-between items-center mb-4">
        <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-md text-sm font-medium">
          {item.category}
        </span>
        <span className="text-xl font-bold text-green-600">
          ${item.price.toFixed(2)}
        </span>
      </div>
      
      <div className="flex items-center gap-2">
        <span className="text-gray-500 text-sm font-medium">
          ({item.rating})
        </span>
      </div>
    </div>
  );
};