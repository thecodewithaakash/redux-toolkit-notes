let cartItems = [];

export const ADD_Item = "ADD_ITEM";
export const REMOVE_ITEM = "REMOVE_ITEM";
export const INCREASE_ITEM_QUANTITY = 'increase_item_quantity'
export const DECREASE_ITEM_QUANTITY = 'decrease_item_quantity'

const cartReducer = (state = cartItems, action) => {
  switch (action.type) {
    case ADD_Item:
      return [...state,action.payload]
    case REMOVE_ITEM:
      return [state.filter((item) => item.productId !== action.payload.productId)]
    case INCREASE_ITEM_QUANTITY:
      return state.map((item)=>{
        if(item.productId === action.payload.productId){
            item.quantity + 1
        }
        return item
      })
    case DECREASE_ITEM_QUANTITY:
        return state.map((item) => {
          if(item.productId === action.payload.productId){
            item.quantity - 1;
          }
          return item
        }).filter((item) => item.quantity > 0)
    default:
      return state;
  }
};

// cartItems = cartReducer(cartItems, {
//   type: ADD_Item,
//   payload: { productId: 1, quantity: 1 },
// });

// cartItems = cartReducer(cartItems, {
//   type: ADD_Item,
//   payload: { productId: 2, quantity: 1 },
// });

// cartItems = cartReducer(cartItems,{type:REMOVE_ITEM,payload:{productId:1,quantity:1}})
// cartItems = cartReducer(cartItems,{type:INCREASE_ITEM_QUANTITY,payload:{productId:1}})
// cartItems= cartReducer(cartItems,{type:DECREASE_ITEM_QUANTITY,payload:{productId:1}})

// console.log(cartItems);


export default cartReducer;
