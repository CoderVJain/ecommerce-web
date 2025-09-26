import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  addItemToCartService,
  getUserCartService,
  removerCartItemService,
  updateCartItemService,
} from "./cartService";

// ✅ Get full cart
export const getUserCart = createAsyncThunk(
  "cart/getUserCart",
  async (_, { getState, rejectWithValue }) => {
    try {
      const { jwt } = getState().auth;
      const data = await getUserCartService(jwt);
      return data; // full cart
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to get cart"
      );
    }
  }
);

// ✅ Add item → backend returns full cart
export const addItemToCart = createAsyncThunk(
  "cart/addItemToCart",
  async (reqData, { getState, rejectWithValue }) => {
    try {
      const { jwt } = getState().auth;
      const data = await addItemToCartService(reqData, jwt);
      return data; // full cart
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to add item"
      );
    }
  }
);

// ✅ Remove item → backend returns only message
export const removerCartItem = createAsyncThunk(
  "cart/removerCartItem",
  async (cartItemId, { getState, rejectWithValue }) => {
    try {
      const { jwt } = getState().auth;
      await removerCartItemService(cartItemId, jwt);
      return cartItemId; // return id so we can filter locally
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete item"
      );
    }
  }
);

// ✅ Update item → backend returns updated CartItem
export const updateCartItem = createAsyncThunk(
  "cart/updateCartItem",
  async (reqData, { getState, rejectWithValue }) => {
    try {
      const { jwt } = getState().auth;
      const data = await updateCartItemService(reqData, jwt);
      return data; // updated CartItem
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update cart item"
      );
    }
  }
);

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cart: null,
    cartItems: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // 🔹 Get Cart
      .addCase(getUserCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUserCart.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = action.payload;
        state.cartItems = action.payload.cartItems || [];
      })
      .addCase(getUserCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // 🔹 Add Item
      .addCase(addItemToCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addItemToCart.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = action.payload;
        state.cartItems = action.payload.cartItems || [];
      })
      .addCase(addItemToCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // 🔹 Remove Item
      .addCase(removerCartItem.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removerCartItem.fulfilled, (state, action) => {
        const removedId = action.payload;

        // 1️⃣ Filter out the removed item
        const updatedCartItems = state.cartItems.filter(
          (item) => item.id !== removedId
        );

        // 2️⃣ Recalculate totals
        const totalPrice = updatedCartItems.reduce(
          (acc, item) => acc + item.price,
          0
        );
        const totalDiscountedPrice = updatedCartItems.reduce(
          (acc, item) => acc + item.discountedPrice,
          0
        );

      const discount = updatedCartItems.reduce(
  (acc, item) => acc + (item.price - item.discountedPrice),
  0
);

        // 3️⃣ Replace cart object to trigger UI re-render
        state.cart = {
          ...state.cart,
          cartItems: updatedCartItems,
          totalPrice,
          totalDiscountedPrice,
          discount,
        };

        
        state.cartItems = updatedCartItems;
      })

      .addCase(removerCartItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // 🔹 Update Item
      .addCase(updateCartItem.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateCartItem.fulfilled, (state, action) => {
        state.loading = false;

        const updatedItem = action.payload; // the updated cart item

        // 1️⃣ Update the item in cartItems
        const updatedCartItems = state.cartItems.map((item) =>
          item.id === updatedItem.id ? updatedItem : item
        );

        const totalPrice = updatedCartItems.reduce(
          (acc, item) => acc + item.price, // already includes quantity
          0
        );

        const totalDiscountedPrice = updatedCartItems.reduce(
          (acc, item) => acc + item.discountedPrice, // already includes quantity
          0
        );

        state.cart = {
          ...state.cart,
          cartItems: updatedCartItems,
          totalPrice,
          totalDiscountedPrice,
        };

        // 4️⃣ Keep cartItems array in state in sync (optional if your component uses it)
        state.cartItems = updatedCartItems;
      })
      .addCase(updateCartItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default cartSlice.reducer;
