import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import CartIcon from "../assets/cart-icon.svg";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProducts,
  fetchProductsData,
  fetchProductsError,
  updateAllProducts,
} from "../store/slices/productsSlice";
import {
  fetchCartItems,
  fetchCartItemsData,
  fetchCartItemsError,
  loadCartItems,
} from "../store/slices/cartSlice";
import { fetchData } from "../store/middleware/api";

export default function Header() {
  const dispatch = useDispatch();
  useEffect(() => {
    // dispatch(
    //   fetchData({
    //     url: "products",
    //     onStart: fetchProducts.type,
    //     onSuccess: updateAllProducts.type,
    //     onError: fetchProductsError.type,
    //   })
    // );

    // dispatch(
    //   fetchData({
    //     url: "carts/5",
    //     onStart: fetchCartItems.type,
    //     onSuccess: loadCartItems.type,
    //     onError: fetchCartItemsError.type,
    //   })
    // );

    // ### Redux Thunk middleware

    // dispatch({}) // Uncaught Error: Actions may not have an undefined "type" property.

    // dispatch({type:''})
    // dispatch({type:'kuch bhi'}) // `dispatch` accepts **only plain action objects**

    /* 
      * `dispatch` accepts **only plain action objects**
      * **Functions are not allowed** unless middleware (e.g., **redux-thunk**) is used

      **One-liner:**
      Redux `dispatch` handles **plain objects**, functions require **middleware**.

    */

    // dispatch(()=>{
    //   console.log('Hii'); // Actions must be plain objects. Use custom middleware for async actions.
    // })

    //after writing custom middleware(redux thunk)
    // dispatch(() => {
    //   console.log("Hii");
    // });

    /* 
      **Redux Thunk** is **middleware** that lets you **dispatch functions instead of plain objects**.
      **Why we use it:**
        * To handle **async logic** (API calls, delays)
        * To dispatch **multiple actions** (loading, success, error)
        * To access `dispatch` and `getState`

        **One-liner:**
        Redux Thunk enables **async actions** by allowing `dispatch` to accept **functions**.
        - redux thunk provide functionality to dispatch functions.
      */

    // moving this below in cartSlice.js

    // dispatch((dispatch)=>{
    //   dispatch(fetchCartItems)
    //   fetch(`https://fakestoreapi.com/carts/5`)
    // .then((res) => res.json())
    // .then((data) => {
    //   dispatch(loadCartItems(data))
    // })
    // .catch(() => {
    //   dispatch(fetchCartItemsError())
    // })

    /* 
           - hum dispatch ke andar dispatch ka use kr sakte hai kyuki hum dispatch ko pass kr sakte hai,inside middleware like this action(dispatch,getState);

             Redux middleware (like redux-thunk) receives dispatch and getState, so it can call dispatch inside another dispatch (action(dispatch, getState)), 
             enabling async logic, conditional dispatching, and multiple actions before the reducer runs.

             Middleware allows dispatch inside dispatch by passing the same dispatch function into the action.
           */
    // })


    dispatch(fetchCartItemsData())
    dispatch(fetchProductsData())
  }, []);
  const cartItems = useSelector((state) => state.cartItems.list);
  return (
    <header>
      <div className="header-contents">
        <h1>
          <Link to="/">Shopee</Link>
        </h1>
        <Link className="cart-icon" to="/cart">
          <img src={CartIcon} alt="cart-icon" />
          <div className="cart-items-count">
            {cartItems.reduce(
              (accumulator, currentItem) => accumulator + currentItem.quantity,
              0
            )}
          </div>
        </Link>
      </div>
    </header>
  );
}
