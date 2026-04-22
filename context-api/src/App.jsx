import { DUMMY_PRODUCTS } from "./dummy-products";
import { CartContext } from "./store/CartContext";

import "./App.css";
import CartContextProvider from "./store/shopping-cart-context";
import Header from "./components/Header";
import Shop from "./components/Shop";

function App() {
  return (
    <CartContextProvider>
      <Header />
      <Shop />
    </CartContextProvider>
  );
}

export default App;
