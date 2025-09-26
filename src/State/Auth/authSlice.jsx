import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import authService from "./authService";

const jwtFromStorage = localStorage.getItem("jwt");

const initialState = {
  jwt: jwtFromStorage ? jwtFromStorage : null, // ✅ store JWT separately
  user: null,
  isLoading: false,
  error: null,
};

// ** Async Thunk Actions **

export const register = createAsyncThunk(
  "auth/register",
  async (userData, thunkAPI) => {
    try {
      const data = await authService.register(userData);
      if (data.jwt) {
        localStorage.setItem("jwt", data.jwt);
      }
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data.message);
    }
  }
);

export const login = createAsyncThunk(
  "auth/login",
  async (userData, thunkAPI) => {
    try {
      const data = await authService.login(userData);
      if (data.jwt) {
        localStorage.setItem("jwt", data.jwt);
      }
      console.log(data);
      return data;
    } catch (error) {
      // Full error object from Axios
      console.log("Axios error object:", error);

      if (error.response) {
        console.log("Backend response data:", error.response.data);
        console.log("Backend status:", error.response.status);
        console.log("Backend headers:", error.response.headers);

        return thunkAPI.rejectWithValue(error.response.data.message);
      } else if (error.request) {
        console.log("No response received:", error.request);
        return thunkAPI.rejectWithValue("No response from server");
      } else {
        console.log("Error setting up request:", error.message);
        return thunkAPI.rejectWithValue(error.message);
      }
    }
  }
);

export const getUser = createAsyncThunk(
  "auth/getUser",
  async (jwt, thunkAPI) => {
    try {
      
      const data = await authService.getUser(jwt);
      
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data.message);
    }
  }
);

export const logout = createAsyncThunk("auth/logout", async () => {
  try {
    await authService.logout();
  } catch (error) {
    console.error("Logout failed:", error);
  }
});

// ** Auth Slice **

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Register cases
      .addCase(register.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.isLoading = false;
        state.jwt = action.payload.jwt; // ✅ store token
        state.user = action.payload.user; // if API returns user in register response
        state.error = null;
      })
      .addCase(register.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Login cases
      .addCase(login.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.jwt = action.payload.jwt; // ✅ store token
        state.user = action.payload.user; // if API returns user in login response
        state.error = null;
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Get User cases
      .addCase(getUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload; // ✅ store user data
        state.error = null;
      })
      .addCase(getUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Logout case
      // Logout case
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
        state.jwt = null; 
        state.isLoading = false;
        state.error = null;
      });
  },
});

export default authSlice.reducer;
