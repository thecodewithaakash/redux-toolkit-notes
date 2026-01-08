import { combineReducers, createStore } from 'redux'
import productsReducer from './productsReducer'
import cartReducer, {
  addCartItem,
  decreaseCartItemQuantity,
  increaseCartItemQuantity,
} from './cartReducer'
import wishListReducer, {
  addWishListItem,
  removeWishListItem,
} from './wishListReducer'

const reducer = combineReducers({
  products: productsReducer,
  cartItems: cartReducer,
  wishList: wishListReducer,
})

// const a = addCartItem(2) // productId,quantity = 1 (default value)
// const a = addCartItem(5,2)
// console.log(a)

const store = createStore(reducer, window.__REDUX_DEVTOOLS_EXTENSION__?.())

console.log(store)

store.dispatch(addCartItem(1))
store.dispatch(addCartItem(12))

store.dispatch(increaseCartItemQuantity(12))

store.dispatch(decreaseCartItemQuantity(12))
store.dispatch(decreaseCartItemQuantity(12))

store.dispatch(addWishListItem(18))
store.dispatch(addWishListItem(11))

store.dispatch(removeWishListItem(11))
store.dispatch(removeWishListItem(18))

console.log(store.getState());

