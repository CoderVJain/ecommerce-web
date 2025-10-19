import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import authService from "./authService";


const jwtFromStorage = localStorage.getItem("jwt");

const initialState = {
  jwt: jwtFromStorage ? jwtFromStorage : null,
  user: null,
  isLoading: false,
  error: null,
};


export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (userData, thunkAPI) => {
    try {
      const data = await authService.registerUser(userData); // call user endpoint
      if (data.jwt) localStorage.setItem("jwt", data.jwt);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);


export const registerAdmin = createAsyncThunk(
  "auth/registerAdmin",
  async (adminData, thunkAPI) => {
    try {
      const data = await authService.registerAdmin(adminData); // call admin endpoint
      if (data.jwt) localStorage.setItem("jwt", data.jwt);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);


export const login = createAsyncThunk(
  "auth/login",
  async (credentials, thunkAPI) => {
    try {
      const data = await authService.login(credentials);
      if (data.jwt) localStorage.setItem("jwt", data.jwt);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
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
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);


export const logout = createAsyncThunk("auth/logout", async () => {
  try {
    await authService.logout();
    localStorage.removeItem("jwt");
  } catch (error) {
    console.error("Logout failed:", error);
  }
});



const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.jwt = action.payload.jwt;
        state.user = action.payload.user;
        state.error = null;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      
      .addCase(registerAdmin.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerAdmin.fulfilled, (state, action) => {
        state.isLoading = false;
        state.jwt = action.payload.jwt;
        state.user = action.payload.user;
        state.error = null;
      })
      .addCase(registerAdmin.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      
      .addCase(login.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.jwt = action.payload.jwt;
        state.user = action.payload.user;
        state.error = null;
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      
      .addCase(getUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.error = null;
      })
      .addCase(getUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
        state.jwt = null;
        state.isLoading = false;
        state.error = null;
      });
  },
});

export default authSlice.reducer;
