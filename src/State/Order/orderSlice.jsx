import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { 
  createOrderService, 
  getOrderByIdService, 
  getUserOrdersService 
} from "./orderService";

// create order
export const createOrder = createAsyncThunk(
  "order/createOrder",
  async (reqData, { getState, rejectWithValue }) => {
    try {
      const { jwt } = getState().auth;
      return await createOrderService(reqData, jwt);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create order"
      );
    }
  }
);

// get order by id
export const getOrderById = createAsyncThunk(
  "order/getOrderById",
  async (orderId, { getState, rejectWithValue }) => {
    try {
      const { jwt } = getState().auth;
      return await getOrderByIdService(orderId, jwt);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to get order by id"
      );
    }
  }
);

// ✅ get user orders
export const getUserOrders = createAsyncThunk(
  "order/getUserOrders",
  async (_, { getState, rejectWithValue }) => {
    try {
      const { jwt } = getState().auth;
      return await getUserOrdersService(jwt);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to get user orders"
      );
    }
  }
);

const orderSlice = createSlice({
  name: "order",
  initialState: {
    orders: [],
    order: null,
    isLoading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // create order
      .addCase(createOrder.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.isLoading = false;
        state.order = action.payload;
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // get order by id
      .addCase(getOrderById.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getOrderById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.order = action.payload;
      })
      .addCase(getOrderById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // ✅ get user orders
      .addCase(getUserOrders.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getUserOrders.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orders = action.payload; // ✅ store list of orders
      })
      .addCase(getUserOrders.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export default orderSlice.reducer;
