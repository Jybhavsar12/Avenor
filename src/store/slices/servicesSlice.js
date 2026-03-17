import { createSlice } from '@reduxjs/toolkit'
import { categories, providers } from '../../data/mockData'

const initialState = {
  activeCategory: 'All',
  categories,
  providers,
  searchTerm: '',
}

const servicesSlice = createSlice({
  name: 'services',
  initialState,
  reducers: {
    setActiveCategory: (state, action) => {
      state.activeCategory = action.payload
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload
    },
  },
})

export const { setActiveCategory, setSearchTerm } = servicesSlice.actions

export default servicesSlice.reducer