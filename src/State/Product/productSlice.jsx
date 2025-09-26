// src/features/products/productSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { findProduct, findProductById } from "./productService";

// Async thunk for fetching products
export const findProducts = createAsyncThunk(
  "products/findProducts",
  async (reqData, { getState, rejectWithValue }) => {
    try {
      
      const { jwt } = getState().auth;

      // call service and pass jwt
      const data = await findProduct(reqData, jwt);
      
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch products");
    }
  }
);


export const findProductByID = createAsyncThunk(
  "products/findProductByID",
  async (reqData, { getState, rejectWithValue }) => {
    try {
     const { jwt } = getState().auth;
      const data = await findProductById(reqData, jwt);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch product"
      );
    }
  }
);

const productSlice = createSlice({
  name: "product",
  initialState: {
    products: [],
    product: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch products
      .addCase(findProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(findProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;  
      })
      .addCase(findProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(findProductByID.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(findProductByID.fulfilled, (state, action) => {
        state.loading = false;
        state.product = action.payload;
      })
      .addCase(findProductByID.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default productSlice.reducer;
