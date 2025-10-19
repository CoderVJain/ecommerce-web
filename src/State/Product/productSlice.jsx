// src/features/products/productSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  findProduct,
  findProductById,
  createProductService,
  deleteProductService,
  deleteProductPermantenlyService,
  getInActiveProductsService,
  makeProductActiveService,
} from "./productService";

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
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch products"
      );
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

export const createProduct = createAsyncThunk(
  "products/createProduct",
  async (productData, { getState, rejectWithValue }) => {
    try {
      const { jwt } = getState().auth;
      const data = await createProductService(productData, jwt);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create product"
      );
    }
  }
);

export const softDeleteProduct = createAsyncThunk(
  "products/softDelete",
  async (id, { getState, rejectWithValue }) => {
    try {
      const { jwt } = getState().auth;
      return await deleteProductService(id, jwt);
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

// Permanent delete thunk
export const deleteProductPermanently = createAsyncThunk(
  "products/permanentDelete",
  async (id, { getState, rejectWithValue }) => {
    try {
      const { jwt } = getState().auth;
      return await deleteProductPermantenlyService(id, jwt);
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const getInActiveProducts = createAsyncThunk(
  "products/getInActiveProducts",
  async (_, { getState, rejectWithValue }) => {
    try {
      const { jwt } = getState().auth;
      const data = await getInActiveProductsService(jwt);

      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch inactive products"
      );
    }
  }
);

export const makeProductActive = createAsyncThunk(
  "products/makeProductActive",
  async (id, { getState, rejectWithValue }) => {
    try {
      const { jwt } = getState().auth;
      const data = await makeProductActiveService(id, jwt);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to make product active"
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
    success: null,
    inactiveProducts: [],
  },
  reducers: {
    clearStatus: (state) => {
      state.error = null;
      state.success = null;
    },
  },
  extraReducers: (builder) => {
    builder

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
      })

      .addCase(createProduct.pending, (state) => {
        state.loading = true;
        state.success = null;
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.success = "Product created successfully";
        state.products.content?.unshift(action.payload); // instantly add new product to table
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(softDeleteProduct.pending, (state) => {
        state.loading = true;
      })
      .addCase(softDeleteProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.products = state.products.content.map((product) =>
          product.id === action.meta.arg
            ? { ...product, active: false }
            : product
        );
      })
      .addCase(softDeleteProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(deleteProductPermanently.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteProductPermanently.fulfilled, (state, action) => {
        state.loading = false;
        state.products = state.products.content.filter(
          (product) => product.id !== action.meta.arg
        );
      })
      .addCase(deleteProductPermanently.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      })

      .addCase(getInActiveProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(getInActiveProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.inactiveProducts = action.payload;
      })
      .addCase(getInActiveProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(makeProductActive.pending, (state) => {
        state.loading = true;
      })
      .addCase(makeProductActive.fulfilled, (state, action) => {
        state.loading = false;

        state.products.content = state.products.content.map((product) =>
          product.id === action.payload.productId
            ? { ...product, active: true }
            : product
        );

        state.inactiveProducts = state.inactiveProducts.filter(
          (product) => product.id !== action.payload.productId
        );
        state.success = "Product activated successfully";
      })
      .addCase(makeProductActive.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default productSlice.reducer;
