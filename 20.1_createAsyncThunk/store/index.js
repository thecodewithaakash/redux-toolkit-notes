import productsReducer from './slices/productsSlice'
import cartReducer from './slices/cartSlice'
import wishListReducer from './slices/wishListSlice'
import { configureStore } from '@reduxjs/toolkit'
import { apiMiddleware } from './middleware/api'
import { func } from './middleware/func'
import { logger } from './middleware/logger'


export const store = configureStore({
  reducer: {
    products: productsReducer,
    cartItems: cartReducer,
    wishList: wishListReducer,
  },

  // koi bhi action ->  reducer pe jane se pehle middleware mein ayega.

  // In Redux, every dispatched action passes through middleware first, then reaches the reducer (unless a middleware stops or modifies it).

  // middleware: [apiMiddleware,func], 
  // middleware: [func], 

  // redux thunk comes with redux toolkit by default,so no need to add "thunk" middleware unless need custom middleware.
  // thunk means "a piece of code that does some delayed work." like function calling,API calling...

  // but if we use middleware like that -> middleware: [apiMiddleware,func] or [] -> so it's throw error because When you manually add middleware, 
  // you usually override the default middleware, which removes thunk — causing the error. 

  //  middleware: [customMiddleware] // ❌ overrides defaults (thunk removed)
  // so that's a reason at the beginning,when we dispatch a functions it throws error

  // dispatch(() => {
  //   console.log('Hii'); // Actions must be plain objects. Use custom middleware for async actions.
  // })

  // so if we don't add middleware so redux thunk included & we are able to dispatch functions but we can mannualy create our own thunk middleware we already did it.


  // u know already custom middleware overrides default thunk middleware but we can solve this problem using this below way:
  // getDefaultMiddleware : this is just a name, we can give any name like a,b,reduxThunk...

  // middleware: (getDefaultMiddleware) => [...getDefaultMiddleware(),logger] 

})

// - https://redux.js.org/usage/writing-logic-thunks
