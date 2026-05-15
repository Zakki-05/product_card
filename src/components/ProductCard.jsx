import { Star, ShoppingCart } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../features/cart/cartSlice';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 group flex flex-col h-full">
      <div className="relative overflow-hidden aspect-square p-4 bg-gray-50 flex items-center justify-center">
        <img 
          src={product.image} 
          alt={product.name} 
          className="object-contain max-h-full max-w-full mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 bg-white px-2 py-1 rounded-full text-xs font-medium text-gray-600 shadow-sm">
          {product.brand}
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <p className="text-sm text-primary-600 font-medium uppercase tracking-wider">
            {product.category}
          </p>
          <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-full">
            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-bold text-yellow-700">{product.rating}</span>
          </div>
        </div>
        
        <h3 className="font-bold text-lg text-gray-900 mb-1 line-clamp-1">{product.name}</h3>
        <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-grow">{product.description}</p>
        
        <div className="flex items-center justify-between mt-auto">
          <span className="text-2xl font-black text-gray-900">₹{product.price.toLocaleString('en-IN')}</span>
          <button 
            onClick={handleAddToCart}
            className="flex items-center gap-2 bg-gray-900 hover:bg-primary-600 text-white px-4 py-2 rounded-xl font-medium transition-colors active:scale-95"
          >
            <ShoppingCart className="h-4 w-4" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
