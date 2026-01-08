import { createSlice } from '@reduxjs/toolkit'
/* 
- createSlice helps in to creates:
  - action types
  - action creators like addCartItem, removeCartItem etc.
  - reducer function like cartReducer
- It uses immer library internally to allow writing "mutating" logic in reducers. 
  - e.g. state.push(), state[existingItemIndex].quantity += 1 etc.
  - But actually it keeps the state immutable under the hood.


*/ 

const findItemIndex = (state, action) =>
  state.findIndex((cartItem) => cartItem.productId === action.payload.productId)

const slice = createSlice({
  name: 'cart',  // slice name,using this name action types will be created like 'cart/addCartItem'
  // initialState:[]
  initialState: {
    loading:false,
    list:[],
    error: ''
  },
  reducers: { // define reducer functions

    fetchCartItems(state){
      state.loading = true;
    },
    fetchCartItemsError(state,action){
      state.loading = false;
      state.error = action.payload || 'Something went wrong!'
    },
    loadAllCartItems(state,action){
      // return action.payload.products 
      
      state.loading = false;
      state.list  = action.payload.products;
      state.error = ''
    },
    addCartItem(state, action) {  // BTS,cart/addCartItem action type will be created
      const existingItemIndex = findItemIndex(state.list, action)
      if (existingItemIndex !== -1) state.list[existingItemIndex].quantity += 1 // here break keyword is not needed because of immer
      else state.list.push({ ...action.payload, quantity: 1 })
    },
    removeCartItem(state, action) {
      const existingItemIndex = findItemIndex(state.list, action)
      state.list.splice(existingItemIndex, 1)
    },
    increaseCartItemQuantity(state, action) {
      const existingItemIndex = findItemIndex(state.list, action)
      state.list[existingItemIndex].quantity += 1
    },
    decreaseCartItemQuantity(state, action) {
      const existingItemIndex = findItemIndex(state.list, action)
      state.list[existingItemIndex].quantity -= 1
      if (state.list[existingItemIndex].quantity === 0)
        state.list.splice(existingItemIndex, 1)
    },
  },
})


// here below, slice.actions.addCartItem is the action creator function for 'cart/addCartItem' action type.

// console.log(slice.actions.addCartItem({ productId: 1, title: 'Sample' })); // { type: 'cart/addCartItem', payload: { productId: 1, title: 'Sample' } }

/* 
- now the above slice object contains:
  - slice.actions.addCartItem is the action creator function for 'cart/addCartItem' action type.
  - slice.actions : contains action creators like addCartItem, removeCartItem etc.
  - slice.reducer : contains the reducer function like cartReducer
  - slice.name : contains the slice name 'cart'

*/

// this is for destructuring purpose not ncessary, this will make easy to get access  of slice's actions from outside files.
export const {
  fetchCartItems,
  fetchCartItemsError,
  loadAllCartItems,
  addCartItem,
  removeCartItem,
  increaseCartItemQuantity,
  decreaseCartItemQuantity,
} = slice.actions

export default slice.reducer // this act like a "export default cartReducer in react-redux example"

// console.log(addCartItem().type);
// console.dir(addCartItem)
// console.log(addCartItem.toString());

//toString

// function hii(){
//   console.log("Radhe Radhe!");
// }

// console.log(hii.toString());







/* 

### Observations after using createSlice from @reduxjs/toolkit:
 - No need to define action types separately.
    - e.g. const ADD_CART_ITEM = 'cart/addCartItem' etc, here slice name -> 'cart' is prefixed automatically.
      - so action type will be 'cart/addCartItem' instead of just 'addCartItem'
      - addToCartItem action type is created automatically based on the reducer function name.

 - No need to define action creators separately.
    - e.g. function addCartItem(payload) { return { type: ADD_CART_ITEM, payload } }
    - action creators are created automatically based on the reducer function name.
    - ex: slice.actions.addCartItem is the action creator function for 'cart/addCartItem' action type.

 - No need to use switch case in reducer function.
    - e.g. switch(action.type) { case ADD_CART_ITEM: ... }
    - because each reducer function is responsible for a specific action type.
    - ex: addCartItem reducer function is responsible for 'cart/addCartItem' action type.

 - Can write "mutating" logic in reducers, because of immer library used internally.
 - Overall less code and more readable.

- redux toolkit uses immerJS to write mutating code...


*/


// findIndex will return index,if not found then -1
// let arr = [1,2,3,4,5];
// arr.findIndex((item) => item === 3); // 2