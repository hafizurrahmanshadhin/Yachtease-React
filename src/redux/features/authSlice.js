import { createSlice } from '@reduxjs/toolkit';
import { persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage/session';

const initialState = {
  step: { id: 1, key: 'USER_IDENTIFIER', label: 'User Identifier' },
  data: {
    role_id: null,
    email: null,
    password: null,
    password_confirmation: null,
    first_name: null,
    last_name: null,
    yacht_name: null,
    yacht_type: null,
    business_name: null,
    business_category: null,
    freelancer_name: null,
    freelancer_category: null,
    nationality: null,
    department: null,
  },
  token: null,
  isVerified: false,
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCurrentStep: (state, action) => {
      state.step = action.payload;
    },
    setAuthData: (state, action) => {
      state.data = { ...state.data, ...action.payload };
    },
    clearAuthData: (state) => {
      state.step = initialState.step;
      state.data = initialState.data;
    },
    setToken: (state, action) => {
      state.token = action.payload;
    },
    setIsVerified: (state, action) => {
      state.isVerified = action.payload;
    },
  },
});

// persist auth slice
const persistConfig = {
  key: 'auth',
  storage,
};

const persistedAuthReducer = persistReducer(persistConfig, authSlice.reducer);

// Action creators are generated for each case reducer function
export const {
  setCurrentStep,
  setAuthData,
  clearAuthData,
  setToken,
  setIsVerified,
} = authSlice.actions;

export default persistedAuthReducer;
