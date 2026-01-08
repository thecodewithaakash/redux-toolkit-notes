import { use } from 'react'
import CartItem from '../components/CartItem'
import { useSelector } from 'react-redux'

export default function Cart() {
  // const cartItems = useSelector((state) => state.cartItems)

  // const cartItems = useSelector((state) => {
  //   return []
  // })

  const cartItems = useSelector(({products,cartItems}) => {
    // console.log(products.list[0]);
    
    // return [products,cartItems]
    // return cartItems;
    
    // map is aaray method so it only works on array
    return cartItems.list.map(({productId,quantity})=> { // map always returns new Array
       const cartProduct = products.list.find((product) => (product.id === productId))
      //  return cartProduct;
      return {...cartProduct,quantity}
    }).filter((title) => title)
    
  })
  console.log(cartItems);
  // https://redux.js.org/usage/deriving-data-selectors#optimizing-selectors-with-memoization : why filter i use ? 

  const isLoading = useSelector((state) => state.cartItems.loading)
  const isError = useSelector((state) => state.cartItems.error)

  console.log("error",isError);
  

  if(isLoading){
    return <h1>Loading...</h1>
  }

  if(isError){
    return <h1>Error:something went wrong</h1>
  }

  
  return (
    <div className="cart-container">
      <h2>Items in Your Cart</h2>
      <div className="cart-items-container">
        <div className="cart-header cart-item-container">
          <div className="cart-item">Item</div>
          <div className="item-price">Price</div>
          <div className="quantity">Quantity</div>
          <div className="total">Total</div>
        </div>
        {cartItems?.map(
          ({ id, title, rating, price, image }) => (
            <CartItem
              key={id}
              productId={id}
              title={title}
              price={price}
              quantity={rating?.count}
              imageUrl={image}
              rating={rating?.rate}
            />
          )
        )}
        <div className="cart-header cart-item-container">
          <div></div>
          <div></div>
          <div></div>
          <div className="total">
            $
            {cartItems.reduce(
              (accumulator, currentItem) =>
                accumulator + currentItem.quantity * currentItem.price,
              0
            )}
          </div>
        </div>
      </div>
    </div>
  )
}






// map

// const courses = ['math', 'science', 'history'];

// const mappedCourses = courses.map(() => {});
// const mappedCourses = courses.map(() => courses);

// console.log(mappedCourses);
// Output: [undefined, undefined, undefined]
// - if we don't return anything then it will return "undefined" by default.

// Reduce

// const items = [1,2,3,4,5];
// const res = items.reduce((acc,currentvalue) => {});
// const res = items.reduce((acc,currentvalue) => acc + currentvalue);
// console.log(res);

// find method returns(it returns one & multiple values also) value if found else "undefined"

// const items = [1,2,3,4,5];
// const res = items.find((item) => item === 1);
// console.log(res);
