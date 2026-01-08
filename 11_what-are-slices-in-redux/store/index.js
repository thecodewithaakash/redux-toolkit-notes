import { combineReducers, createStore } from 'redux'
import productsReducer from './slices/productsSlice'
import cartReducer from './slices/cartSlice'
import wishListReducer from './slices/wishListSlice'

const reducer = combineReducers({
  products: productsReducer, // products slice
  cartItems: cartReducer, // cartItems slice
  wishList: wishListReducer, // wishList slice
})


// key of state object is 'products', 'cartItems', 'wishList' is a slice.

export const store = createStore(
  reducer,
  window.__REDUX_DEVTOOLS_EXTENSION__?.()
)

// console.log(store.getState());
