import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { clearCart } from '../features/cart/cartSlice';

const CheckoutPage = () => {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);

  useEffect(() => {
    // We optionally clear the cart upon successful "checkout" to simulate a finished flow.
    // Uncomment the below line if we want it to clear automatically on visit.
    // dispatch(clearCart());
  }, [dispatch]);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
      <div className="bg-white rounded-3xl shadow-xl p-10 border border-gray-100 flex flex-col items-center">
        <div className="text-green-500 mb-6">
          <CheckCircle className="h-24 w-24 mx-auto" />
        </div>
        <h1 className="text-4xl font-black text-gray-900 mb-4">Order Confirmed!</h1>
        <p className="text-lg text-gray-500 mb-8 max-w-md">
          Thank you for your purchase. Your order has been received and is being processed. 
          A confirmation email will be sent shortly.
        </p>
        
        <div className="bg-gray-50 p-6 rounded-2xl w-full max-w-sm mb-8 text-left">
          <h3 className="font-bold text-gray-900 mb-2">Order Details</h3>
          <div className="flex justify-between text-gray-600 mb-1">
            <span>Order Number:</span>
            <span className="font-mono font-medium">#ORD-{Math.floor(Math.random() * 1000000)}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Total Amount:</span>
            <span className="font-bold text-gray-900">₹{cart.totalPrice > 0 ? cart.totalPrice.toLocaleString('en-IN') : '1,59,900'}</span>
          </div>
        </div>

        <button 
          onClick={() => dispatch(clearCart())}
          className="mb-4 text-gray-500 hover:text-gray-900 underline"
        >
          Clear Cart & Reset
        </button>

        <Link 
          to="/"
          className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-xl font-medium transition-colors active:scale-95 inline-flex items-center"
        >
          Return to Home
        </Link>
      </div>
    </div>
  );
};

export default CheckoutPage;
