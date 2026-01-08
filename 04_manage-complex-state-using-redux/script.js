import { createStore } from "redux";
import { productsList } from "./productsList";

const initialState = {
  products: productsList,
  cartItems: [],
  wishList: [],
};

const CART_ADD_ITEM = "cart/addItem";
const CART_REMOVE_ITEM = "cart/removeItem";
const CART_ITEM_INCREASE_QUANTITY = "cart/increaseItemQuantity";
const CART_ITEM_DECREASE_QUANTITY = "cart/decreaseItemQuantity";

const WISHLIST_ADD_ITEM = "wishList/addItem";
const WISHLIST_REMOVE_ITEM = "wishList/removeItem";

function reducer(state = initialState, action) {
  // console.log(action); // first it will print defualt action  of redux -> @INIT then it will print other actions if exist's
  // console.log(state);  // initial states
  // return state;

  switch (action.type) {
    case CART_ADD_ITEM:
      return { ...state, cartItems: [...state.cartItems, action.payload] };
    case CART_REMOVE_ITEM:
      return {
        ...state,
        cartItems: state.cartItems.filter(
          (cartItem) => cartItem.productId !== action.payload.productId
        ),
      };
    case CART_ITEM_INCREASE_QUANTITY:
      return {
        ...state,
        cartItems: state.cartItems.map((cartItem) => {
          if (cartItem.productId === action.payload.productId) {
            // return {} // returning empty state
            return { ...cartItem, quantity: cartItem.quantity + 1 };
          }
          return cartItem;
        }),
      };
    case CART_ITEM_DECREASE_QUANTITY:
      return {
        ...state,
        cartItems: state.cartItems
          .map((cartItem) => {
            if (cartItem.productId === action.payload.productId) {
              return { ...cartItem, quantity: cartItem.quantity - 1 };
            }
            return cartItem;
          })
          .filter((cartItem) => cartItem.quantity > 0),
      };

    case WISHLIST_ADD_ITEM:
      return { ...state, wishList: [...state.wishList, action.payload] };

    case WISHLIST_REMOVE_ITEM:
      return {
        ...state,
        wishList: state.wishList.filter(
          (wishListItem) => wishListItem.productId !== action.payload.productId
        ),
      };
    default:
      return state;
  }
}

const store = createStore(reducer, window.__REDUX_DEVTOOLS_EXTENSION__?.());

console.log(store);

store.dispatch({ type: CART_ADD_ITEM, payload: { productId: 1, quantity: 1 } });
store.dispatch({
  type: CART_ADD_ITEM,
  payload: { productId: 12, quantity: 1 },
});
store.dispatch({ type: CART_REMOVE_ITEM, payload: { productId: 1 } });
store.dispatch({
  type: CART_ITEM_INCREASE_QUANTITY,
  payload: { productId: 12 },
});
store.dispatch({
  type: CART_ITEM_DECREASE_QUANTITY,
  payload: { productId: 12 },
});

store.dispatch({
  type: CART_ITEM_DECREASE_QUANTITY,
  payload: { productId: 12 },
});

store.dispatch({ type: WISHLIST_ADD_ITEM, payload: { productId: 18 } });
store.dispatch({ type: WISHLIST_ADD_ITEM, payload: { productId: 11 } });
store.dispatch({ type: WISHLIST_REMOVE_ITEM, payload: { productId: 11 } });
store.dispatch({ type: WISHLIST_REMOVE_ITEM, payload: { productId: 18 } });
console.log(store.getState());


// let reduxState = {
//   name:"Aakash",
//   age:20,
//   post:0
// }

// mutability way
// reduxState.post = reduxState.post + 1;
// console.log(reduxState);

// immutability way
// reduxState = {...reduxState,post:reduxState.post + 1}
// console.log("immutability",reduxState);


/* 

### Notes:
- dispatch takes action & payload(op) then it sends to the reducer then reducer perform action's on state's.
- state : current state of whole application.
- Action: current action's of application
- map function return new modified version of array.


### Questions:
- how reducer & dispatch  commnunicate with each other to perform actions & update state's ? 
- is map return new modified version of array ? 
- null vs undefined in JavaScript ?
- HOC in Javascript & React ? 

*/
