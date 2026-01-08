import cartReducer, {
  CART_ADD_ITEM,
  CART_ITEM_DECREASE_QUANTITY,
  CART_ITEM_INCREASE_QUANTITY,
  CART_REMOVE_ITEM,
} from "./cartReducer";
import ConfigureStore, { combineReducers } from "./my-redux/app";
import ProductReducer from "./productReducer";
import wishListReducer, {
  ADD_WISHLIST,
  REMOVE_WISHLIST,
} from "./wishListReducer";

const reducer = combineReducers(
  {
  products:ProductReducer,
  cartItems:cartReducer,
  wishList:wishListReducer
}
)

const store = ConfigureStore(reducer);

// console.log(store);

const unsubscribe = store.subscribe(() => {
  console.log(store.getState());
});

// unsubscribe()

store.dispatch({ type: CART_ADD_ITEM, payload: { productId: 1, quantity: 1 } });
store.dispatch({
  type: CART_ADD_ITEM,
  payload: { productId: 12, quantity: 1 },
});
store.dispatch({
  type: CART_ITEM_INCREASE_QUANTITY,
  payload: { productId: 12 },
})
// store.dispatch({
//   type: CART_ITEM_DECREASE_QUANTITY,
//   payload: { productId: 12 },
// })

// store.dispatch({
//   type: CART_ITEM_DECREASE_QUANTITY,
//   payload: { productId: 12 },
// })

store.dispatch({ type: ADD_WISHLIST, payload: { productId: 18 } })
// store.dispatch({ type: ADD_WISHLIST, payload: { productId: 11 } })
// store.dispatch({ type: REMOVE_WISHLIST, payload: { productId: 11 } })
// store.dispatch({ type: REMOVE_WISHLIST, payload: { productId: 18 } })
// console.log(store.getState())
