import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from 'lucide-react';
import { addToCart, decreaseCart, removeFromCart, clearCart } from '../features/cart/cartSlice';

const CartPage = () => {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const handleRemoveFromCart = (cartItem) => {
    dispatch(removeFromCart(cartItem));
  };

  const handleDecreaseCart = (cartItem) => {
    dispatch(decreaseCart(cartItem));
  };

  const handleIncreaseCart = (cartItem) => {
    dispatch(addToCart(cartItem));
  };

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  if (cart.cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col items-center justify-center min-h-[60vh]">
        <div className="bg-gray-50 p-8 rounded-full mb-6">
          <ShoppingBag className="h-24 w-24 text-gray-300" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
        <p className="text-gray-500 mb-8 text-center max-w-md">Looks like you haven't added any products to your cart yet. Discover our premium collection and find something you love.</p>
        <Link 
          to="/products" 
          className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-xl font-medium transition-colors active:scale-95"
        >
          <ArrowLeft className="h-5 w-5" />
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-8">Shopping Cart</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items */}
        <div className="lg:w-2/3 flex flex-col gap-4">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            {cart.cartItems.map(cartItem => (
              <div key={cartItem.id} className="flex flex-col sm:flex-row items-center p-6 border-b border-gray-100 last:border-b-0 gap-6">
                <div className="w-24 h-24 bg-gray-50 rounded-xl p-2 flex-shrink-0">
                  <img src={cartItem.image} alt={cartItem.name} className="w-full h-full object-contain mix-blend-multiply" />
                </div>
                
                <div className="flex-grow text-center sm:text-left">
                  <h3 className="text-lg font-bold text-gray-900">{cartItem.name}</h3>
                  <p className="text-sm text-gray-500">{cartItem.category}</p>
                </div>
                
                <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-1">
                  <button 
                    onClick={() => handleDecreaseCart(cartItem)}
                    className="p-2 hover:bg-white rounded-lg transition-colors text-gray-600"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="font-semibold w-6 text-center">{cartItem.cartQuantity}</span>
                  <button 
                    onClick={() => handleIncreaseCart(cartItem)}
                    className="p-2 hover:bg-white rounded-lg transition-colors text-gray-600"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex flex-col items-end gap-2 min-w-[100px]">
                  <span className="text-lg font-bold">₹{(cartItem.price * cartItem.cartQuantity).toLocaleString('en-IN')}</span>
                  <button 
                    onClick={() => handleRemoveFromCart(cartItem)}
                    className="text-red-500 hover:text-red-700 flex items-center gap-1 text-sm font-medium transition-colors"
                  >
                    <Trash2 className="h-4 w-4" /> Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center">
            <Link to="/products" className="text-primary-600 hover:text-primary-700 font-medium flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" /> Continue Shopping
            </Link>
            <button 
              onClick={handleClearCart}
              className="text-gray-500 hover:text-red-600 font-medium border border-gray-200 px-4 py-2 rounded-lg transition-colors"
            >
              Clear Cart
            </button>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:w-1/3">
          <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 sticky top-24">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
            
            <div className="flex flex-col gap-4 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({cart.totalQuantity} items)</span>
                <span className="font-semibold text-gray-900">₹{cart.totalPrice.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>
              <div className="border-t border-gray-200 pt-4 flex justify-between items-center">
                <span className="text-lg font-bold text-gray-900">Total</span>
                <span className="text-2xl font-black text-gray-900">₹{cart.totalPrice.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <Link 
              to="/checkout"
              className="w-full flex items-center justify-center bg-gray-900 hover:bg-primary-600 text-white px-6 py-4 rounded-xl font-medium transition-all active:scale-95 text-lg"
            >
              Checkout Now
            </Link>
            <div className="mt-4 text-center">
              <p className="text-xs text-gray-500 flex items-center justify-center gap-1">
                <ShieldCheck className="h-4 w-4" /> Secure checkout
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
