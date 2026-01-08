import productsReducer from "./slices/productsSlice";
import cartReducer from "./slices/cartSlice";
import wishListReducer from "./slices/wishListSlice";
import { configureStore } from "@reduxjs/toolkit";
import { logger } from './middleware/logger'

// curring in javaScript
// function logger(a,b,c){

// }

// currying version
// function logger(a){
//   return function(b){
//     return function(c){
//       console.log(a,b,c);
//     }
//   }
// }

// logger(a)(b)(c);

// how currying used in redux toolkit middleware

// function logger(store){
//   return function(next){
//     return function(action){
//       // console.log(store,next,action);

//       console.log("store :",store);
//       console.log("next :",next);
//       console.log("action :",action);

//       // if we are not add next(action) then middleware not proceed futher actions so our state will not update in UI.
//       // u see without next(action), our navbar carts are not updating even not effect in redux devtools.
//       // because middleware hold the action & it's payload until we can't write next(action).

//       next(action)
//     }
//   }
// }

// shorter way - moved in middleware folder
// const logger = (store) => (next) => (action) => {
//   console.log("store :", store);
//   console.log("next :", next);
//   console.log("action :", action);

//   // if we are not add next(action) then middleware not proceed futher actions so our state will not update in UI.
//   // u see without next(action), our navbar carts are not updating even not effect in redux devtools.
//   // because middleware hold the action & it's payload until we can't write next(action).

//   next(action);
// };

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cartItems: cartReducer,
    wishList: wishListReducer,
  },
  middleware: [logger],
});

// - we can't call api inside reducers because reducers is a pure function.
/* - Reducers in Redux must be pure functions — they should only compute the next state from the current state and action.
Calling APIs (side effects) inside reducers breaks purity, so API calls should be handled in middleware (like Redux Thunk or Saga) instead. */

// A **pure function** is one that:
// - Always returns the same output for the same input.
// - Has **no side effects** (doesn’t modify external state, call APIs, log, etc.).
// - predictable

// 👉 In short: *Deterministic + no side effects = pure function.*

// - API calls is not predictable, have side effects.
// - that's a reason we can't keep api calls inside reducers...
