import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getCurrentUserApi } from "../api/auth.api";

const normalizeUser = (user) => {
  if (!user) return null;
  return {
    ...user,
    name: user.name || user.userName || user.fullName || "",
    email: user.email || user.userEmail || "",
  };
};

// Check authentication on app load
export const checkAuth =createAsyncThunk("auth/checkAuth",async () => {
      const response =await getCurrentUserApi();
      return normalizeUser(response.user);
    }
  );

const initialState = {
  user: null,
  isAuthenticated: false,
  loading: true,
  hasCheckedAuth: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    loginSuccess: (state, action) => {
      state.user = normalizeUser(action.payload);
      state.isAuthenticated = true;
      state.hasCheckedAuth = true;
      state.loading = false;
      state.error = null;
    },

    logoutSuccess: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.hasCheckedAuth = true;
      state.loading = false;
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // checkAuth Pending
      .addCase(checkAuth.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      // checkAuth Success
      .addCase(checkAuth.fulfilled, (state, action) => {
        state.loading = false;
        state.user = normalizeUser(action.payload);
        state.isAuthenticated = true;
        state.hasCheckedAuth = true;
      })

      // checkAuth Failed
      .addCase(checkAuth.rejected, (state) => {
        state.loading = false;
        state.user = null;
        state.isAuthenticated = false;
        state.hasCheckedAuth = true;
      })

  }
});

export const {loginSuccess,logoutSuccess}=authSlice.actions;
export default authSlice.reducer
