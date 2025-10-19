import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  cancelOrderService,
  confirmOrderService,
  deleteOrderService,
  deliverOrderService,
  getAllOrdersService,
  shipOrderService,
} from "./orderService";

export const getAllOrders = createAsyncThunk(
  "admin/order/getAllOrders",
  async (_, { getState, rejectWithValue }) => {
    try {
      const { jwt } = getState().auth;
      return await getAllOrdersService(jwt);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to get all orders"
      );
    }
  }
);

export const confirmOrder = createAsyncThunk(
  "admin/order/confirmOrder",
  async (orderId, { getState, rejectWithValue }) => {
    try {
      const { jwt } = getState().auth;
      return await confirmOrderService(orderId, jwt);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to confirm order"
      );
    }
  }
);

export const shipOrder = createAsyncThunk(
  "admin/order/shipOrder",
  async (orderId, { getState, rejectWithValue }) => {
    try {
      const { jwt } = getState().auth;
      return await shipOrderService(orderId, jwt);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to confirm order"
      );
    }
  }
);

export const deliverOrder = createAsyncThunk(
  "admin/order/deliverOrder",
  async (orderId, { getState, rejectWithValue }) => {
    try {
      const { jwt } = getState().auth;
      return await deliverOrderService(orderId, jwt);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to confirm order"
      );
    }
  }
);

export const cancelOrder = createAsyncThunk(
  "admin/order/cancelOrder",
  async (orderId, { getState, rejectWithValue }) => {
    try {
      const { jwt } = getState().auth;
      return await cancelOrderService(orderId, jwt);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to confirm order"
      );
    }
  }
);

export const deleteOrder = createAsyncThunk(
  "admin/order/deleteOrder",
  async (orderId, { getState, rejectWithValue }) => {
    try {
      const { jwt } = getState().auth;
      return await deleteOrderService(orderId, jwt);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to confirm order"
      );
    }
  }
);

const updateOrderInList = (orders, updatedOrder) =>
  orders.map((order) => (order.id === updatedOrder.id ? updatedOrder : order));

const orderSlice = createSlice({
  name: "adminOrder",
  initialState: {
    orders: [],
    isLoading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllOrders.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getAllOrders.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orders = action.payload;
      })
      .addCase(getAllOrders.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      .addCase(confirmOrder.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(confirmOrder.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orders = updateOrderInList(state.orders, action.payload);
      })
      .addCase(confirmOrder.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      .addCase(shipOrder.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(shipOrder.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orders = updateOrderInList(state.orders, action.payload);
      })
      .addCase(shipOrder.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      .addCase(deliverOrder.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deliverOrder.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orders = updateOrderInList(state.orders, action.payload);
      })
      .addCase(deliverOrder.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      .addCase(cancelOrder.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(cancelOrder.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orders = updateOrderInList(state.orders, action.payload);
      })
      .addCase(cancelOrder.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      .addCase(deleteOrder.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteOrder.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orders = state.orders.filter(
          (order) => order.id !== action.payload.id
        );
      })
      .addCase(deleteOrder.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export default orderSlice.reducer;
