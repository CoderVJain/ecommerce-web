import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage"; // uses localStorage by default

// Import all reducers
import authReducer from "./Auth/authSlice";
import productReducer from "./Product/productSlice";
import cartReducer from "./Cart/cartSlice";
import orderReducer from "./Order/orderSlice";
import addressReducer from "./Address/addressSlice";
import paymentReducer from "./Payment/paymentSlice";
import adminOrderReducer from "./Admin/Order/orderSlice";

// Combine reducers
const rootReducer = combineReducers({
  auth: authReducer,
  product: productReducer,
  cart: cartReducer,
  order: orderReducer,
  address: addressReducer,
  payment: paymentReducer,
  adminOrder: adminOrderReducer,
});

// Persist configuration
const persistConfig = {
  key: "root",
  storage,
  whitelist: ["auth", "cart"], // persist only what you need (avoid large slices)
};

// Create persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Configure store
const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // suppress redux-persist warnings
    }),
});

// Create persistor
export const persistor = persistStore(store);

export default store;
