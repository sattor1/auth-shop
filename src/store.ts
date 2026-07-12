import { configureStore } from '@reduxjs/toolkit';
import { authReducer } from './components/auth/authSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});

export type AuthStoreState = ReturnType<typeof store.getState>;
export type AuthStoreDispatch = typeof store.dispatch;
