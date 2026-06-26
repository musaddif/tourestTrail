import { createSlice } from '@reduxjs/toolkit';
import {
  registerUser,
  loginUser,
  logoutUser,
  restoreSession,
  getCurrentUser,
  getUserProfile,
} from '../authThunk/authThunk';

const initialState = {
  user_auth: null,
  profile: null,
  loading: false,
  error: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError: state => {
      state.error = null;
    },
    setAuthState: (state, action) => {
      state.user_auth = action.payload.user;
      state.profile = action.payload.profile;
      state.isAuthenticated = true;
      state.loading = false;
      state.error = null;
    },

    clearAuthState: state => {
      state.user_auth = null;
      state.profile = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: builder => {
    // registerUser
    builder
      .addCase(registerUser.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user_auth = action.payload.user;
        state.profile = action.payload.profile;
        state.user_auth = action.payload.user;
        state.profile = action.payload.profile;
        state.isAuthenticated = false;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Registration failed';
      });

    // loginUser
    builder
      .addCase(loginUser.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user_auth = action.payload.user;
        state.profile = action.payload.profile;
        state.isAuthenticated = true; state.user_auth = action.payload.user;
        state.profile = action.payload.profile;
        state.isAuthenticated = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Login failed';
      });

    // logoutUser
    builder
      .addCase(logoutUser.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(logoutUser.fulfilled, state => {
        state.loading = false;
        state.user_auth = null;
        state.profile = null;
        state.isAuthenticated = false; state.user_auth = null;
        state.profile = null;
        state.isAuthenticated = false;
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Logout failed';
      });

    // restoreSession
    builder
      .addCase(restoreSession.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(restoreSession.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.user) {
          state.user_auth = action.payload.user;
          state.profile = action.payload.profile;
          state.isAuthenticated = true;
        } else {
          state.user_auth = null;
          state.profile = null;
          state.isAuthenticated = false;
        }

      })
      .addCase(restoreSession.rejected, (state, action) => {
        state.loading = false;
        state.token = null;
        state.user_auth = null;
        state.profile = null;
        state.session = null;
        state.isAuthenticated = false;
        state.error = action.payload || 'Failed to restore session';
      });

    // getCurrentUser
    builder
      .addCase(getCurrentUser.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCurrentUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user_auth = action.payload.user;
      })
      .addCase(getCurrentUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to get current user';
      });

    // getUserProfile
    builder
      .addCase(getUserProfile.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUserProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
      })
      .addCase(getUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to get user profile';
      });
  },
});

export const { clearError,
  setAuthState,
  clearAuthState, } = authSlice.actions;
export default authSlice.reducer;
