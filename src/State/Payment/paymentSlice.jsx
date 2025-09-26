import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { createPaymentService } from "./paymentService";

export const createPayment = createAsyncThunk(
  "payment/createPayment",
  async (orderId, { getState, rejectWithValue }) => {
    try {
      const { jwt } = getState().auth; // get JWT from auth slice
      const data = await createPaymentService(orderId, jwt);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Payment failed");
    }
  }
);

const paymentSlice = createSlice({
  name: "payment",
  initialState: {
    loading: false,
    sessionUrl: null,
    status: null,
    message: null,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createPayment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createPayment.fulfilled, (state, action) => {
        state.loading = false;
        state.status = action.payload.status;
        state.message = action.payload.message;
        state.sessionUrl = action.payload.sessionUrl;
      })
      .addCase(createPayment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to create payment session";
      });
  },
});

export default paymentSlice.reducer;
