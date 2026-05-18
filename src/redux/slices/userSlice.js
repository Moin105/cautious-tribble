import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for fetching user data
export const fetchUserData = createAsyncThunk(
  'user/fetchUserData',
  async (userId, { rejectWithValue }) => {
    try {
      console.log('🔍 Fetching user with ID:', userId);
      const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
      
      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('✅ User fetched successfully:', data);
      return data;
    } catch (error) {
      console.error('❌ Fetch error:', error.message);
      return rejectWithValue(error.message);
    }
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState: {
    data: null,
    loading: false,
    error: null,
    currentUser: null,
  },
  reducers: {
    setCurrentUser: (state, action) => {
      state.currentUser = action.payload;
    },
    clearUserData: (state) => {
      state.data = null;
      state.currentUser = null;
      state.error = null;
      state.loading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserData.pending, (state) => {
        console.log('⏳ Fetch pending...');
        state.loading = true;
        state.error = null;
        state.data = null;
      })
      .addCase(fetchUserData.fulfilled, (state, action) => {
        console.log('✅ Fetch fulfilled:', action.payload);
        state.loading = false;
        state.data = action.payload;
        state.error = null;
      })
      .addCase(fetchUserData.rejected, (state, action) => {
        console.log('❌ Fetch rejected:', action.payload);
        state.loading = false;
        state.error = action.payload;
        state.data = null;
      });
  },
});

export const { setCurrentUser, clearUserData } = userSlice.actions;

// Selectors
export const selectUserData = (state) => state.user.data;
export const selectUserLoading = (state) => state.user.loading;
export const selectUserError = (state) => state.user.error;
export const selectCurrentUser = (state) => state.user.currentUser;

export default userSlice.reducer;
