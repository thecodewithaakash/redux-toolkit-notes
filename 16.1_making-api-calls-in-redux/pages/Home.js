import React from 'react'
import { useSelector } from 'react-redux'
import Product from '../components/Product'
import { use } from 'react'

export default function Home() {
  // const productsList = useSelector((state) => state.products)
  // useSelector(console.log)
  // console.log(productsList);

  // selectors means callback function which is passing to useSelector to select a particular slice of the state from the store.
  const productsList = useSelector((state) => state.products.list)
  const isLoading = useSelector((state) => state.products.loading)
  const isError = useSelector((state) => state.products.error);



  if(isError){
    return isError ? <>Error: {isError} </> : null
  }

  if(isLoading){
    return <>Loading....</>
  }
  
  return (
    <div className="products-container">
      {productsList && productsList.map(({ id, title, rating, price, image }) => (
        <Product
          key={id}
          productId={id}
          title={title}
          rating={rating.rate}
          price={price}
          imageUrl={image}
        />
      ))}
    </div>
  )
}
