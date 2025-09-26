import { configureStore } from '@reduxjs/toolkit';
import authReducer from './Auth/authSlice';
import productReducer from './Product/productSlice';
import cartReducer from './Cart/cartSlice';
import orderReducer from './Order/orderSlice';
import addressReducer from './Address/addressSlice'
import paymentReducer from './Payment/paymentSlice'

const store = configureStore({
  reducer: {
    auth: authReducer,
    product: productReducer,
    cart: cartReducer,
    order: orderReducer,
    address: addressReducer,
    payment: paymentReducer,
  },
});

export default store;