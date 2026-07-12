import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface AuthState {
  login: string;
  password: string;
  name: string;
}

const initialState: AuthState = {
  login: '',
  password: '',
  name: '',
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (
      state,
      action: PayloadAction<Pick<AuthState, 'login' | 'password'>>,
    ) => {
      state.login = action.payload.login || '';
      state.password = action.payload.password || '';
    },
    registration: (state, action: PayloadAction<AuthState>) => {
      state = action.payload;
    },
  },
});

export const { login, registration } = authSlice.actions;

export const authReducer = authSlice.reducer;
