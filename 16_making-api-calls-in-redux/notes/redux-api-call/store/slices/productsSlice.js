// import { productsList } from '../productsList'

import { createSlice } from "@reduxjs/toolkit";

// export default function productsReducer(state = productsList) {
//   return state
// }

const slice = createSlice({
  name: "product",
  initialState: [],
  reducers: {
    updateAllProducts(state, action) {
      return action.payload;
    },
  },
});

export const { updateAllProducts } = slice.actions;
export default slice.reducer;
