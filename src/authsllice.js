import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosclient from "./utils/axiosclient";
import { getApiErrorMessage } from "./utils/formatters";

const saveToken = (token) => {
  try {
    if (token) localStorage.setItem("quehub_token", token);
  } catch {
    // Ignore storage access errors
  }
};

const clearToken = () => {
  try {
    localStorage.removeItem("quehub_token");
  } catch {
    // Ignore storage access errors
  }
};

// REGISTER
export const registerUser = createAsyncThunk(
  "auth/register",
  async (userdata, { rejectWithValue }) => {
    try {
      const response = await axiosclient.post("/user/register", userdata);
      saveToken(response.data.token);
      return response.data.user;
    } catch (error) {
      return rejectWithValue(getApiErrorMessage(error, "Registration failed."));
    }
  }
);

// LOGIN
export const loginUser = createAsyncThunk(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await axiosclient.post("/user/login", credentials);
      saveToken(response.data.token);
      return response.data.user;
    } catch (error) {
      return rejectWithValue(getApiErrorMessage(error, "Login failed."));
    }
  }
);

// CHECK USER
export const checkUser = createAsyncThunk(
  "auth/check",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosclient.get("/user/check");
      return response.data.user;
    } catch (error) {
      if (error?.response?.status === 401) {
        clearToken();
      }
      return rejectWithValue(
        getApiErrorMessage(error, "No active session.")
      );
    }
  }
);

// LOGOUT
export const logoutUser = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      await axiosclient.post("/user/logout");
      clearToken();
      return null;
    } catch (error) {
      clearToken();
      // Clear local session even if server token already expired
      if (error?.response?.status === 401) {
        return null;
      }
      return rejectWithValue(getApiErrorMessage(error, "Logout failed."));
    }
  }
);

// SLICE
const authslice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    loading: false,
    authChecked: false,
    isAuthenticated: false,
    error: null,
  },
  reducers: {
    clearAuthError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // REGISTER
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.authChecked = true;
        state.error = null;
        state.isAuthenticated = !!action.payload;
        state.user = action.payload;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.authChecked = true;
        state.error = action.payload;
        state.isAuthenticated = false;
        state.user = null;
      })

      // LOGIN
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.authChecked = true;
        state.error = null;
        state.isAuthenticated = !!action.payload;
        state.user = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.authChecked = true;
        state.error = action.payload;
        state.isAuthenticated = false;
        state.user = null;
      })

      // CHECK
      .addCase(checkUser.pending, (state) => {
        state.error = null;
      })
      .addCase(checkUser.fulfilled, (state, action) => {
        state.authChecked = true;
        state.error = null;
        state.isAuthenticated = !!action.payload;
        state.user = action.payload;
      })
      .addCase(checkUser.rejected, (state) => {
        state.authChecked = true;
        state.error = null;
        state.isAuthenticated = false;
        state.user = null;
      })

      // LOGOUT
      .addCase(logoutUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.loading = false;
        state.error = null;
        state.isAuthenticated = false;
        state.user = null;
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.isAuthenticated = false;
        state.user = null;
      });
  },
});

export const { clearAuthError } = authslice.actions;
export default authslice.reducer;
