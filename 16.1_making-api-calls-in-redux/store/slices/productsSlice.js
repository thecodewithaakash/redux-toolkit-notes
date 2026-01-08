// import { productsList } from '../productsList'

// export default function productsReducer(state = productsList) {
//   return state
// }

// import { productsList } from '../productsList'

import { createSlice } from "@reduxjs/toolkit";

// export default function productsReducer(state = productsList) {
//   return state
// }

const slice = createSlice({
  name: "product",
  // initialState: [],
  initialState: {
    loading: false,
    list: [],
    error: ''
  },
  reducers: {
    // updateAllProducts(state, action) {
    //   // state = action.payload;
    //   return action.payload;
    // },

     fetchProducts(state) {
      state.loading = true;
    },

    fetchProductsError(state,action){
      state.loading = false;
      state.error = action.payload || 'Something went wrong!'
    },
    updateAllProducts(state, action) {
      // state = action.payload;

      // when data received, make loading = false;
      state.loading = false;
      state.list = action.payload;
      state.error = ''
    },
    
  },
});

export const { updateAllProducts,fetchProducts,fetchProductsError } = slice.actions;
export default slice.reducer;
