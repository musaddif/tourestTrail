import { createAsyncThunk } from '@reduxjs/toolkit';
import { supabase } from '../../App/Config/supabase';

// Helper to extract a user-friendly error message
const getErrorMessage = error => {
  return error?.message || error || 'An unexpected error occurred';
};

/**
 * Register a new user
 */
export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async (
    { email, password, fullName, phoneNumber, role },
    { rejectWithValue },
  ) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: 'touriststrail://auth/callback',
        },
      });

      if (error) throw error;

      if (!data?.user) {
        throw new Error('Registration failed. No user returned.');
      }

      const profileData = {
        id: data.user.id,
        full_name: fullName,
        email,
        phone_number: phoneNumber,
        role,
        created_at: new Date().toISOString(),
      };

      const { error: profileError } = await supabase
        .from('profiles')
        .insert(profileData);

      if (profileError) throw profileError;

      return {
        user: data.user,
        profile: profileData,
        emailConfirmationRequired: !data.session,
      };
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

/**
 * Login user
 */
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async ({ email, password }, { rejectWithValue, dispatch }) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      if (!data?.user) {
        throw new Error('Login failed. No user returned.');
      }

      const profileResult = await dispatch(getUserProfile(data.user.id));

      if (getUserProfile.rejected.match(profileResult)) {
        throw new Error(
          profileResult.payload || 'Failed to fetch user profile',
        );
      }

      return {
        user: data.user,
        profile: profileResult.payload,
      };
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

/**
 * Logout user
 */
export const logoutUser = createAsyncThunk(
  'auth/logoutUser',
  async (_, { rejectWithValue }) => {
    try {
      const { error } = await supabase.auth.signOut();

      if (error) throw error;

      return true;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

/**
 * Restore existing session
 */
export const restoreSession = createAsyncThunk(
  'auth/restoreSession',
  async (_, { rejectWithValue, dispatch }) => {
    try {
      const {
        data: { session },
        error,
      } = await supabase.auth.getSession();

      if (error) throw error;

      if (!session) {
        return {
          user: null,
          profile: null,
        };
      }

      const profileResult = await dispatch(getUserProfile(session.user.id));

      if (getUserProfile.rejected.match(profileResult)) {
        throw new Error(
          profileResult.payload || 'Failed to fetch user profile',
        );
      }

      return {
        user: session.user,
        profile: profileResult.payload,
      };
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

/**
 * Get current authenticated user
 */
export const getCurrentUser = createAsyncThunk(
  'auth/getCurrentUser',
  async (_, { rejectWithValue }) => {
    try {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();

      if (error) throw error;

      return { user };
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

/**
 * Get user profile
 */
export const getUserProfile = createAsyncThunk(
  'auth/getUserProfile',
  async (userId, { rejectWithValue }) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error) throw error;

      return data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);