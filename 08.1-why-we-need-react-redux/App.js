import Product from "./components/Product";

import "./App.css";
import { store } from "./store/index.js";

export default function App() {
  const products = store.getState().products

  
  return (
    <div className="products-container">
      {/* {'products'} // textNode */}
      {products.map(({ id, title, rating, price, image }) => (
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
