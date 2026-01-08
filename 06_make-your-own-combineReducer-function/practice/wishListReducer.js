
export const ADD_WISHLIST = 'add_wishlist'
export const REMOVE_WISHLIST = 'remove_wishlist'
let wishList = [];

const wishListReducer = (state = wishList, action) => {
    // console.log(typeof state);
    
    switch(action.type){
        case ADD_WISHLIST:
            return  [...state,action.payload]
        case REMOVE_WISHLIST:
            return state.filter((item)=> item.productId !== action.payload.productId)
        default:
            return wishList;
    }
}

// wishList = wishListReducer(wishList,{type:ADD_WISHLIST,payload:{productId:1,quantity:1}})
// wishList = wishListReducer(wishList,{type:ADD_WISHLIST,payload:{productId:2,quantity:1}})
// wishList = wishListReducer(wishList,{type:REMOVE_WISHLIST,payload:{productId:1,quantity:1}})
// console.log(wishList);

export default wishListReducer
