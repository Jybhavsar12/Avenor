import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  nextToastId: 1,
  toasts: [],
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    pushToast: (state, action) => {
      state.toasts.push({
        id: state.nextToastId,
        duration: 4200,
        variant: 'success',
        ...action.payload,
      })
      state.nextToastId += 1
    },
    dismissToast: (state, action) => {
      state.toasts = state.toasts.filter((toast) => toast.id !== action.payload)
    },
  },
})

export const { dismissToast, pushToast } = uiSlice.actions

export default uiSlice.reducer