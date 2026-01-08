import { produce } from 'immer'

// Action Types
export const CART_ADD_ITEM = 'cart/addItem'
const CART_REMOVE_ITEM = 'cart/removeItem'
const CART_ITEM_INCREASE_QUANTITY = 'cart/increaseItemQuantity'
const CART_ITEM_DECREASE_QUANTITY = 'cart/decreaseItemQuantity'

// Action Creators
export function addCartItem(productData) {
  return { type: CART_ADD_ITEM, payload: productData }
}

export function removeCartItem(productId) {
  return { type: CART_REMOVE_ITEM, payload: { productId } }
}

export function decreaseCartItemQuantity(productId) {
  return {
    type: CART_ITEM_DECREASE_QUANTITY,
    payload: { productId },
  }
}

export function increaseCartItemQuantity(productId) {
  return {
    type: CART_ITEM_INCREASE_QUANTITY,
    payload: { productId },
  }
}


// export default function cartReducer(originalState = [], action) {

//   // first we get the existingItem.
//   return produce(originalState, (state) => {
//     const existingItemIndex = state.findIndex( // if not found then findIndex return -1;
//       (cartItem) => cartItem.productId === action.payload.productId
//     )


//     switch (action.type) {
//       case CART_ADD_ITEM:
//         if (existingItemIndex !== -1) {
//           state[existingItemIndex].quantity += 1
//           return state;
//         }
//         state.push({ ...action.payload, quantity: 1 })
//         return state;
//       case CART_REMOVE_ITEM:
//         state.splice(existingItemIndex, 1)
//         return state
//       case CART_ITEM_INCREASE_QUANTITY:
//         state[existingItemIndex].quantity += 1
//         return state
//       case CART_ITEM_DECREASE_QUANTITY:
//         state[existingItemIndex].quantity -= 1
//         if (state[existingItemIndex].quantity === 0) {
//           state.splice(existingItemIndex, 1)
//         }
//         return state;
//       default:
//         return state;
//     }

//   })
// }

// Reducer
// export default function cartReducer(originalState = [], action) {

//   // first we get the existingItem.
//   return produce(originalState, (state) => {
//     const existingItemIndex = state.findIndex( // if not found then findIndex return -1;
//       (cartItem) => cartItem.productId === action.payload.productId
//     )


//     switch (action.type) {
//       case CART_ADD_ITEM:
//         if (existingItemIndex !== -1) {
//           state[existingItemIndex].quantity += 1
//           break
//         } 

//         // - Note: state.push(...) modifies the array directly and returns the new length, so you don’t need to return it.
//         // return state.push({ ...action.payload, quantity: 1 }) // we not need to return state because .push returning Array length internally...

//        state.push({ ...action.payload, quantity: 1 })
//         break
//       case CART_REMOVE_ITEM:
//         state.splice(existingItemIndex, 1)
//         break
//       case CART_ITEM_INCREASE_QUANTITY:
//         state[existingItemIndex].quantity += 1
//         break
//       case CART_ITEM_DECREASE_QUANTITY:
//         state[existingItemIndex].quantity -= 1
//         if (state[existingItemIndex].quantity === 0) {
//           state.splice(existingItemIndex, 1)
//         }
//     }

//     return state
//   })
// }

// without produce()

export default function cartReducer(state = [], action) {
    const existingItemIndex = state.findIndex( // if not found then findIndex return -1;
      (cartItem) => cartItem.productId === action.payload.productId
    )

    switch (action.type) {
      case CART_ADD_ITEM:
        if (existingItemIndex !== -1) {
          state[existingItemIndex].quantity += 1
          break
        } 

        // - Note: state.push(...) modifies the array directly and returns the new length, so you don’t need to return it.
        // return state.push({ ...action.payload, quantity: 1 }) // we not need to return state because .push returning Array length internally...

       state.push({ ...action.payload, quantity: 1 })
        break
      case CART_REMOVE_ITEM:
        state.splice(existingItemIndex, 1)
        break
      case CART_ITEM_INCREASE_QUANTITY:
        state[existingItemIndex].quantity += 1
        break
      case CART_ITEM_DECREASE_QUANTITY:
        state[existingItemIndex].quantity -= 1
        if (state[existingItemIndex].quantity === 0) {
          state.splice(existingItemIndex, 1)
        }
    }

    return state
}

// const users = [
//   {
//     id:1,
//     name:"Aakash",
//     age:20
//   },
//   {
//     id:2,
//     name:"Aakash",
//     age:20
//   }
// ]


// without produce


// const index = users.findIndex((user) => {
//   return user.id === 2; // if not then findIndex return -1 & start from 0(if index 1 then it will give 0)
// })

// console.log(index);


// arr.push() returns length of Array.

// const arr = [12];
// const arrayLength = arr.push("Hello");
// console.log(arrayLength);


// splice
// const arr = [1,2,3,4,5];

// const res = splice(start,deleteCount)

// const res = arr.splice(arr,1);
// const res = arr.splice(arr,2);

// const res = arr.splice(arr[2],1);
// console.log(res);
