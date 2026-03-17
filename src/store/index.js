import { configureStore } from '@reduxjs/toolkit'
import bookingsReducer from './slices/bookingsSlice'
import servicesReducer from './slices/servicesSlice'
import uiReducer from './slices/uiSlice'

export const store = configureStore({
  reducer: {
    bookings: bookingsReducer,
    services: servicesReducer,
    ui: uiReducer,
  },
})