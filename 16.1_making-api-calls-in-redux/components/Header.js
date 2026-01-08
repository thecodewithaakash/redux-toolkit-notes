import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import CartIcon from "../assets/cart-icon.svg";
import { useDispatch, useSelector } from "react-redux";
import {
  updateAllProducts,
  fetchProducts,
  fetchProductsError,
} from "../store/slices/productsSlice";
import { productsList } from "../store/productsList";
import {
  fetchCartItems,
  loadAllCartItems,
  fetchCartItemsError,
} from "../store/slices/cartSlice";

export default function Header() {
  const dispatch = useDispatch();

  useEffect(() => {
    // without api call, by sending JSON data - productList
    // dispatch(updateAllProducts(productsList))

    // Api call with redux state
    dispatch(fetchProducts());

    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        dispatch(updateAllProducts(data));
      })
      .catch((err) => {
        // dispatch(fetchProductsError(err.message))
        dispatch(fetchProductsError());
      });

    // The fetch API is non-blocking (asynchronous)
    //  setTimeout() is asynchronous & non-blocking. I

    // setTimeout(()=>{
    //     fetch('https://fakestoreapi.com/products').then((res) => res.json())
    // .then((data) => {
    //   dispatch(updateAllProducts(data))
    // })
    // .catch((err)=>{
    //   // dispatch(fetchProductsError(err.message))
    //   dispatch(fetchProductsError())
    // });

    // },500)

    dispatch(fetchCartItems());
    fetch("https://fakestoreapi.com/cart/5")
      .then((res) => res.json())
      .then((data) => {
        dispatch(loadAllCartItems(data));
      })
      .catch((error) => {
        dispatch(fetchCartItemsError());
        // console.log(err);
      });

    // Nested  api call but not recommended

    //  fetch('https://fakestoreapi.com/products').then((res) => res.json())
    // .then((data) => {
    //   dispatch(updateAllProducts(data))
    //   fetch('https://fakestoreapi.com/carts/5').then((res)=> res.json()).then((data)=>{
    //   dispatch(loadAllCartItems(data))
    // }).catch((err) => {
    //   // dispatch()
    //   console.log(err);

    // })
    // })
    // .catch((err)=>{
    //   // dispatch(fetchProductsError(err.message))
    //   dispatch(fetchProductsError())
    // });
  }, []);

  const cartItems = useSelector((state) => state.cartItems.list);
  console.log("cartItems", cartItems);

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
