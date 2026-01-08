import { combineReducers, createStore } from "redux";
import cartReducer, { ADD_Item } from "./cartReducer";
import productReducer from "./productReducer";
import wishListReducer, { ADD_WISHLIST } from "./wishListReducer";

const reducer = combineReducers({
  products: productReducer,
  cartItems: cartReducer,
  wishList: wishListReducer,
});

const store = createStore(
  reducer,
  window.__REDUX_DEVTOOLS_EXTENSION__?.()
)

// console.log(store);

store.dispatch({ type: ADD_Item, payload: { productId: 1, quantity: 1 } });
store.dispatch({ type: ADD_WISHLIST, payload: { productId: 2 } });
console.log(store.getState());

/* 

### Notes:
- Redux Toolkit's configureStore method will automatically call combineReducers for you if you pass in an object of slice reducers

- difference between reducers & slices in redux ? 
*/