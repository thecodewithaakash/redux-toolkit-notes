import {
  createAsyncThunk,
  createSelector,
  createSlice,
} from "@reduxjs/toolkit";

const findItemIndex = (state, action) =>
  state.findIndex(
    (cartItem) => cartItem.productId === action.payload.productId
  );

export const fetchCartItemsData = createAsyncThunk(
  "cart/fetchCartItems", // actionType/PrefixType -> it's create new Action Type which we can use inside extra Reducers function.
  async () => {
    //  callback function
    try {
      const response = await fetch(`https://fakestoreapi.com/carts/5`);
      return response.json();
    } catch (err) {
      throw err;
    }
  }
);

console.dir(fetchCartItemsData);

/* 
- the above console.dir will return this below "actionCreator" : 

fulfilled : ƒ actionCreator(arg)
pending : ƒ actionCreator()
rejected : ƒ actionCreator()
typePrefix : "cart/fetchCartItems"
*/


const slice = createSlice({
  name: "cart",
  initialState: {
    loading: false,
    list: [],
    error: "",
  },
  reducers: {
    // fetchCartItems(state) {
    //   state.loading = true;
    // },
    // fetchCartItemsError(state, action) {
    //   state.loading = false;
    //   state.error = action.payload || "Something went wrong!";
    // },
    // loadCartItems(state, action) {
    //   state.loading = false;
    //   state.list = action.payload.products;
    // },

    // now just above things not needed because createAsyncThunk provided these things...
    // these things handle below inside -> extraReducers

    addCartItem(state, action) {
      const existingItemIndex = findItemIndex(state.list, action);
      if (existingItemIndex !== -1) state.list[existingItemIndex].quantity += 1;
      else state.list.push({ ...action.payload, quantity: 1 });
    },
    removeCartItem(state, action) {
      const existingItemIndex = findItemIndex(state.list, action);
      state.list.splice(existingItemIndex, 1);
    },
    increaseCartItemQuantity(state, action) {
      const existingItemIndex = findItemIndex(state.list, action);
      state.list[existingItemIndex].quantity += 1;
    },
    decreaseCartItemQuantity(state, action) {
      const existingItemIndex = findItemIndex(state.list, action);
      state.list[existingItemIndex].quantity -= 1;
      if (state.list[existingItemIndex].quantity === 0)
        state.list.splice(existingItemIndex, 1);
    },
  },
  extraReducers: (builder) => {
    builder
      // addCase(actionCreator(like pending,fulfilled), callback function))
      .addCase(fetchCartItemsData.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCartItemsData.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload.products;
      })
      .addCase(fetchCartItemsData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Something went wrong!";
      });
  },
});

const getCartItems = ({ products, cartItems }) => {
  return cartItems.list
    .map(({ productId, quantity }) => {
      const cartProduct = products.list.find(
        (product) => product.id === productId
      );
      return { ...cartProduct, quantity };
    })
    .filter(({ title }) => title);
};

export const getAllCartItems = createSelector(
  getCartItems,
  (cartItems) => cartItems
);
export const getCartLoadingState = (state) => state.cartItems.loading;
export const getCartError = (state) => state.cartItems.error;

export const {
  addCartItem,
  removeCartItem,
  increaseCartItemQuantity,
  decreaseCartItemQuantity,
} = slice.actions;

export default slice.reducer;

// - https://redux-toolkit.js.org/api/createreducer