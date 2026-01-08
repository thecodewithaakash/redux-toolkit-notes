import productsReducer from './slices/productsSlice'
import cartReducer from './slices/cartSlice'
import wishListReducer from './slices/wishListSlice'
import { configureStore } from '@reduxjs/toolkit'

 const rootReducer =  {
    products: productsReducer, // here key "products" is a slice.
    cartItems: cartReducer,
    wishList: wishListReducer,
  }

export const store = configureStore({
 reducer:rootReducer
})



// slices created by configureStore
// export const store = configureStore({
//   reducer: {
//     products: productsReducer, // here key "products" is a slice.
//     cartItems: cartReducer,
//     wishList: wishListReducer,
//   },
// })

// when we using configureStore, we not need to tell redux devtools,it is intergated internallyy.
// i mean we don't need to add any extra configuration to connect with redux devtools  when we using configureStore