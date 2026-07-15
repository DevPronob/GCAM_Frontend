import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import type { TypedUseSelectorHook } from 'react-redux';
import memberReducer from './api/features/memberSlice';
import eventReducer from './api/features/eventSlice';
import galleryReducer from './api/features/gallerySlice';
import adReducer from './api/features/adSlice';

export const store = configureStore({
  reducer: {
    members: memberReducer,
    events: eventReducer,
    gallery: galleryReducer,
    ads: adReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Use throughout your app instead of plain `useDispatch` and `useSelector`
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
