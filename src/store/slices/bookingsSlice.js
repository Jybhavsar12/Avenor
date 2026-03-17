import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  draftBooking: null,
  nextBookingId: 3,
  bookings: [
    {
      id: 'BK-001',
      providerId: 'nova-housekeeping',
      providerName: 'Nova Housekeeping',
      serviceId: 'deep-home-reset',
      serviceName: 'Deep Home Reset',
      date: '2026-03-19',
      time: '11:30 AM',
      address: 'Creditview Road, Brampton, ON',
      note: 'Please focus on kitchen surfaces, entryway floors, and upstairs windows.',
      price: 249,
      duration: '4 hrs',
      status: 'Confirmed',
    },
    {
      id: 'BK-002',
      providerId: 'atelier-beauty',
      providerName: 'Atelier Beauty Studio',
      serviceId: 'bridal-prep-session',
      serviceName: 'Bridal Prep Session',
      date: '2026-03-14',
      time: '09:00 AM',
      address: 'Mississauga Road, Brampton, ON',
      note: 'Completed successfully with an add-on hair treatment and finishing touch-up.',
      price: 425,
      duration: '3 hrs',
      status: 'Completed',
    },
  ],
}

const bookingsSlice = createSlice({
  name: 'bookings',
  initialState,
  reducers: {
    startBooking: (state, action) => {
      state.draftBooking = action.payload
    },
    confirmBooking: (state, action) => {
      const booking = {
        ...action.payload,
        id: `BK-${String(state.nextBookingId).padStart(3, '0')}`,
        status: 'Confirmed',
      }

      state.bookings.unshift(booking)
      state.draftBooking = null
      state.nextBookingId += 1
    },
  },
})

export const { confirmBooking, startBooking } = bookingsSlice.actions

export default bookingsSlice.reducer