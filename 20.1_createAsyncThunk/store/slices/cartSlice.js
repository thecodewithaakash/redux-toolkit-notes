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
  "cart/fetchCartItems",
  async () => {
    try {
      const response = await fetch("https://fakestoreapi.com/carts/5");
      return response.json();
    } catch (error) {
      throw error;
    }
  }
);

// console.dir(fetchCartItemsData);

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
      .addCase(fetchCartItemsData.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCartItemsData.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload.products;
      })
      .addCase(fetchCartItemsData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "something went wrong";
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
export const getCartLoadingState = (state) => state.products.loading;
export const getCartError = (state) => state.products.error;

export const {
  // fetchCartItemsError,
  // fetchCartItems,
  // loadCartItems,
  addCartItem,
  removeCartItem,
  increaseCartItemQuantity,
  decreaseCartItemQuantity,
} = slice.actions;

// here if we do call like this -> dispatch(fetchCartItemsData()) outside cartSlice.js -> then we got error  -> "dispatch is not a function."
// if we don't want to call the function then call like this -> dispatch(fetchCartItemsData)

// export const fetchCartItemsData = (dispatch) => {
//   dispatch(fetchCartItems);
//   fetch(`https://fakestoreapi.com/carts/5`)
//     .then((res) => res.json())
//     .then((data) => {
//       dispatch(loadCartItems(data));
//     })
//     .catch(() => {
//       dispatch(fetchCartItemsError());
//     });
// };

// if we want to call the function like that -> dispatch(fetchCartItemsData())
// now it is not throw arrow because we added one extra anonymous(arrow) function.

// Thunk Action creator - means it does return immediately it takes time for function calling & dispatching

// export const fetchCartItemsData = () => (dispatch) => {
//   dispatch(fetchCartItems);
//   fetch(`https://fakestoreapi.com/carts/5`)
//     .then((res) => res.json())
//     .then((data) => {
//       dispatch(loadCartItems(data));
//     })
//     .catch(() => {
//       dispatch(fetchCartItemsError());
//     });
// };

export default slice.reducer;
