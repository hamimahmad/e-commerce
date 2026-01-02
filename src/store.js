import { configureStore } from '@reduxjs/toolkit'
import {  ProductSlice } from './ProductSlices/ProductSlices'

export const store = configureStore({
  reducer: {
    Allproducts : ProductSlice.reducer,
  },
})