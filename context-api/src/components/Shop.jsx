import { use } from "react";
import { CartContext } from "../store/CartContext";
import Product from "./Product";

export default function Shop() {
  const { products } = use(CartContext);

  return (
    <section id="shop">
      <h2>Elegant Clothing for Everyone</h2>

      <ul id="products">
        {products.map((product) => (
          <li key={product.id}>
            <Product {...product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
