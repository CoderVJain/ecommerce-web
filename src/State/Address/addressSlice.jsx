import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getAddressesService, saveAddressService } from "./addressService";

// ✅ Fetch addresses
export const getAddresses = createAsyncThunk(
  "address/getAddresses",
  async (_, { getState, rejectWithValue }) => {
    try {
      const { jwt } = getState().auth;
      return await getAddressesService(jwt);
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// ✅ Save a new address
export const saveAddress = createAsyncThunk(
  "address/saveAddress",
  async (address, { getState, rejectWithValue }) => {
    try {
      const { jwt } = getState().auth;
      return await saveAddressService(address, jwt);
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const addressSlice = createSlice({
  name: "address",
  initialState: {
    addresses: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Get Addresses
      .addCase(getAddresses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAddresses.fulfilled, (state, action) => {
        state.loading = false;
        state.addresses = action.payload;
      })
      .addCase(getAddresses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Save Address
      .addCase(saveAddress.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(saveAddress.fulfilled, (state, action) => {
        state.loading = false;
        state.addresses.push(action.payload); // ✅ Add to list
      })
      .addCase(saveAddress.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default addressSlice.reducer;
