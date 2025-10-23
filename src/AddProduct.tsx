import { useContext, useState } from "react";
import { CartContext } from "./useContext";

export default function AddProduct() {
  const { dispatch } = useContext(CartContext);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();

    const newProduct = {
      id: Date.now(),
      name,
      price: Number(price),
    };

    dispatch({ type: "ADD_TO_CART", payload: newProduct });
    setName("");
    setPrice("");
  };

  return (
    <form onSubmit={handleAdd}>
      <input
        type="text"
        placeholder="ProductName"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
}
