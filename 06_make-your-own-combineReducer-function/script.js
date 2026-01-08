import { createStore } from 'redux'
import productsReducer from './productsReducer'
import cartReducer, {
  CART_ADD_ITEM,
  CART_ITEM_DECREASE_QUANTITY,
  CART_ITEM_INCREASE_QUANTITY,
} from './cartReducer'
import wishListReducer, {
  WISHLIST_ADD_ITEM,
  WISHLIST_REMOVE_ITEM,
} from './wishListReducer'

function combineReducers(reducers) {
  const reducerKeys = Object.keys(reducers) // ['products', 'cartItems', 'wishList'] -> getting all keys from reducers object

  return function (state = {}, action) {
    const nextState = {}
    debugger
    for (let i = 0; i < reducerKeys.length; i++) {
      const key = reducerKeys[i] // 1. products 2. cartItems 3. wishList
      const reducer = reducers[key] // using key to get corresponding reducer function like productsReducer, cartReducer, wishListReducer

      // here we getting all previous state for that key like products state, cartItems state, wishList state ex: state = { products: [data], cartItems: [data], wishList: [] }
      const previousStateForKey = state[key] 
      const nextStateForKey = reducer(previousStateForKey, action) // calling that reducer function with previous state and action to get next state for that key
      nextState[key] = nextStateForKey // assigning nextState after getting updated state from reducer function
    }

    return nextState
  }
}

/* 

1. const key = reducerKeys[i] ---> first i get keys like products, cartItems, wishList from reducers object 
2. const reducer = reducers[key] --> then i get reducer function using that key from reducers object like productsReducer, cartReducer, wishListReducer
3. const previousStateForKey = state[key]  ---> then i get previous state like ex: state = { products: [data], cartItems: [data], wishList: [] } i mean state before dispatching action for that key
4. const nextStateForKey = reducer(previousStateForKey, action) ---> then i call that reducer function give it previous state and action to get next state for that key
5.  nextState[key] = nextStateForKey ---> finally i set that next state for that key in nextState object
6. return nextState ---> after looping through all keys i return nextState object which contains updated state for all keys

*/

const reducer = combineReducers({
  products: productsReducer,
  cartItems: cartReducer,
  wishList: wishListReducer,
})

const store = createStore(reducer, window.__REDUX_DEVTOOLS_EXTENSION__?.())

console.log(store)

store.dispatch({ type: CART_ADD_ITEM, payload: { productId: 1, quantity: 1 } })
store.dispatch({ type: CART_ADD_ITEM, payload: { productId: 12, quantity: 1 } })
store.dispatch({
  type: CART_ITEM_INCREASE_QUANTITY,
  payload: { productId: 12 },
})
store.dispatch({
  type: CART_ITEM_DECREASE_QUANTITY,
  payload: { productId: 12 },
})

store.dispatch({
  type: CART_ITEM_DECREASE_QUANTITY,
  payload: { productId: 12 },
})

store.dispatch({ type: WISHLIST_ADD_ITEM, payload: { productId: 18 } })
store.dispatch({ type: WISHLIST_ADD_ITEM, payload: { productId: 11 } })
store.dispatch({ type: WISHLIST_REMOVE_ITEM, payload: { productId: 11 } })
store.dispatch({ type: WISHLIST_REMOVE_ITEM, payload: { productId: 18 } })
console.log(store.getState())
