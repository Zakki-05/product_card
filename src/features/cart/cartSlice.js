import { createSlice } from '@reduxjs/toolkit';
import toast from 'react-hot-toast';

const loadCartFromLocalStorage = () => {
  try {
    const serializedState = localStorage.getItem('cart');
    if (serializedState === null) {
      return { cartItems: [], totalQuantity: 0, totalPrice: 0 };
    }
    const parsedState = JSON.parse(serializedState);
    return {
      cartItems: Array.isArray(parsedState?.cartItems) ? parsedState.cartItems : [],
      totalQuantity: typeof parsedState?.totalQuantity === 'number' ? parsedState.totalQuantity : 0,
      totalPrice: typeof parsedState?.totalPrice === 'number' ? parsedState.totalPrice : 0,
    };
  } catch (e) {
    console.warn("Could not load cart from local storage", e);
    return { cartItems: [], totalQuantity: 0, totalPrice: 0 };
  }
};

const initialState = loadCartFromLocalStorage();

const saveCartToLocalStorage = (state) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem('cart', serializedState);
  } catch (e) {
    console.warn("Could not save cart to local storage", e);
  }
};

const calculateTotals = (state) => {
  let { total, quantity } = state.cartItems.reduce(
    (cartTotal, cartItem) => {
      const { price, cartQuantity } = cartItem;
      const itemTotal = price * cartQuantity;
      cartTotal.total += itemTotal;
      cartTotal.quantity += cartQuantity;
      return cartTotal;
    },
    { total: 0, quantity: 0 }
  );
  state.totalQuantity = quantity;
  state.totalPrice = total;
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const existingIndex = state.cartItems.findIndex(
        (item) => item.id === action.payload.id
      );

      if (existingIndex >= 0) {
        state.cartItems[existingIndex].cartQuantity += 1;
        toast.success(`Increased ${state.cartItems[existingIndex].name} quantity`);
      } else {
        const tempProduct = { ...action.payload, cartQuantity: 1 };
        state.cartItems.push(tempProduct);
        toast.success(`${action.payload.name} added to cart`);
      }
      
      calculateTotals(state);
      saveCartToLocalStorage(state);
    },
    removeFromCart: (state, action) => {
      const nextCartItems = state.cartItems.filter(
        (item) => item.id !== action.payload.id
      );
      state.cartItems = nextCartItems;
      toast.error(`${action.payload.name} removed from cart`);
      
      calculateTotals(state);
      saveCartToLocalStorage(state);
    },
    decreaseCart: (state, action) => {
      const itemIndex = state.cartItems.findIndex(
        (item) => item.id === action.payload.id
      );

      if (state.cartItems[itemIndex].cartQuantity > 1) {
        state.cartItems[itemIndex].cartQuantity -= 1;
      } else if (state.cartItems[itemIndex].cartQuantity === 1) {
        const nextCartItems = state.cartItems.filter(
          (item) => item.id !== action.payload.id
        );
        state.cartItems = nextCartItems;
        toast.error(`${action.payload.name} removed from cart`);
      }
      
      calculateTotals(state);
      saveCartToLocalStorage(state);
    },
    clearCart: (state) => {
      state.cartItems = [];
      toast.success('Cart cleared');
      calculateTotals(state);
      saveCartToLocalStorage(state);
    },
    getTotals: (state) => {
      calculateTotals(state);
      saveCartToLocalStorage(state);
    },
  },
});

export const { addToCart, removeFromCart, decreaseCart, clearCart, getTotals } = cartSlice.actions;

export default cartSlice.reducer;
