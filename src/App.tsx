import { CartProvider } from "./useContext";
import AddProduct from "./AddProduct";
import Cart from "./Cart";

export default function App() {
  return (
    <CartProvider>
      <div>
        <AddProduct />
        <Cart />
      </div>
    </CartProvider>
  );
}
