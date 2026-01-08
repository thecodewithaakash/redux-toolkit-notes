import Product from "./components/Product";

import "./App.css";
import { useSelector } from "react-redux";
import { store } from "./store/index.js";

export default function App() {
  const productsList = useSelector((state) => state.products);
  // console.log(store.getState().products);

  return (
    <div className="products-container">
      {/* {'products'} textNode */}
      {productsList.map(({ id, title, rating, price, image }) => (
        <Product
          key={id}
          title={title}
          rating={rating.rate}
          price={price}
          imageUrl={image}
        />
      ))}
    </div>
  );
}
