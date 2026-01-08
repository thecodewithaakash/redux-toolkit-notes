import { createStore } from "redux";
import { productsList } from "../productsList.js";

let reduxState = {
  products: productsList,
  cartItems: [],
  wishLists: [],
};

// constant type declarations
const ADD_ITEM = "add_item";
const REMOVE_ITEM = "remove_item";
const INCREASE_ITEM_QUANTITY = "increase_item_quantity";
const DECREASE_ITEM_QUANTITY = "decrease_item_quantity";

const ADD_WISHLIST = "add_wishlist";
const REMOVE_WISHLIST = "remove_wishlist";

const reducer = (state = reduxState, action) => {
  switch (action.type) {
    case ADD_ITEM:
      return { ...state, cartItems: [...state.cartItems, action.payload] };
    case REMOVE_ITEM:
      return {
        ...state,
        cartItems: [
          ...state.cartItems.filter(
            (item) => item.productId !== action.payload.productId
          ),
        ],
      };
    case INCREASE_ITEM_QUANTITY:
      return {
        ...state,
        cartItems: [
          ...state.cartItems
            .map((item) => {
              if (item.productId === action.payload.productId) {
                item.quantity += action.payload.quantity;
              }
              return item;
            })
            .filter((item) => item.quantity > 0),
        ],
      };
    case DECREASE_ITEM_QUANTITY:
      return {
        ...state,
        cartItems: [
          ...state.cartItems
            .map((item) => {
              if (item.productId === action.payload.productId) {
                item.quantity -= action.payload.quantity;
              }
              return item;
            })
            .filter((item) => item.quantity > 0),
        ],
      };
    case ADD_WISHLIST:
      return { ...state, wishLists: [...state.wishLists, action.payload] };
    case REMOVE_WISHLIST:
      return {
        ...state,
        wishLists: [
          ...state.wishLists.filter(
            (itemList) => itemList.productId !== action.payload.productId
          ),
        ],
      };
    default:
      return state;
  }
};

// reduxState = reducer(reduxState, {
//   type: ADD_ITEM,
//   payload: { productId: 1, quantity: 1 },
// });

// reduxState = reducer(reduxState, {
//   type: ADD_ITEM,
//   payload: { productId: 2, quantity: 2 },
// });

// reduxState = reducer(reduxState, {
//   type: REMOVE_ITEM,
//   payload: { productId: 1, quantity: 1 },
// });

// reduxState = reducer(reduxState, {
//   type: INCREASE_ITEM_QUANTITY,
//   payload: { productId: 1, quantity: 3 },
// });

// reduxState = reducer(reduxState, {
//   type: DECREASE_ITEM_QUANTITY,
//   payload: { productId: 1, quantity: 1 },
// });

// reduxState = reducer(reduxState, {
//   type: ADD_WISHLIST,
//   payload: { productId: 1, quantity: 1 },
// });

// reduxState = reducer(reduxState, {
//   type: ADD_WISHLIST,
//   payload: { productId: 2, quantity: 1 },
// });

// reduxState = reducer(reduxState, {
//   type: REMOVE_WISHLIST,
//   payload: { productId: 1, quantity: 1 },
// });

// console.log(reduxState);

const store = createStore(reducer);

const unsubcribe = store.subscribe(() => {
  console.log(store.getState());
});

store.dispatch({ type: ADD_ITEM, payload: { productId: 1, quantity: 6 } });
store.dispatch({type:ADD_ITEM,payload:{productId:2,quantity:1}})
store.dispatch({ type: REMOVE_ITEM, payload: { productId: 2, quantity: 1 } });
store.dispatch({type:INCREASE_ITEM_QUANTITY,payload:{productId:1,quantity:7}})
store.dispatch({
  type: DECREASE_ITEM_QUANTITY,
  payload: { productId: 1, quantity: 3 },
});
