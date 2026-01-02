import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value: null,
  cart: localStorage.getItem("cart") ? JSON.parse(localStorage.getItem("cart")) : [],
  heart:[],
  Subtotal: 0,
}

export const ProductSlice = createSlice({
  name: 'value',
  initialState,
  reducers: {
    ProductReducer: (state,action) => {
        state.value = action.payload

    },

     filterReducer: (state,action) => {
        state.value = action.payload

    },
    
    CartReducer: (state,action) => {

      const exist = state.cart.find((item) => item.id == action.payload.id ) 

      if(!exist){
         state.cart = [...state.cart , action.payload]
         localStorage.setItem("cart", JSON.stringify([...state.cart]))
      }

    },

    removeReducer: (state,action) => {
      state.cart = state.cart.filter((item) => item.id !== action.payload )
      localStorage.setItem("cart", JSON.stringify([...state.cart]))
    },

   HeartReducer: (state,action) => {
      state.heart = [...state.heart , action.payload]
    },

    QuantityIncreement: (state,action) => {
     state.cart = state.cart.map((item) =>{
      return item.id == action.payload ? {...item, quan : item.quan+1} : item
     })
     localStorage.setItem("cart", JSON.stringify([...state.cart]))
    },

    QuantityDecreement: (state,action) => {
     state.cart = state.cart.map((item) =>{
      return item.id == action.payload ? {...item, quan : item.quan > 1 ? item.quan -1 : 1} : item
     })
     localStorage.setItem("cart", JSON.stringify([...state.cart]))
    },
    SubTotalReducer: (state) => {
     state.Subtotal = state.cart.reduce(
      (current,item)=> current + (item.quan * item.price),
      0
     )
     localStorage.setItem("cart", JSON.stringify([...state.cart]))
    },


  },
})

// Action creators are generated for each case reducer function
export const {  ProductReducer,filterReducer, CartReducer,HeartReducer,removeReducer, QuantityIncreement,QuantityDecreement,SubTotalReducer  } = ProductSlice.actions

export default ProductSlice.reducer