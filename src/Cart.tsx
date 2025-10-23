import { useContext } from "react";
import { CartContext } from "./useContext";

export default function Cart() {
  const { state, dispatch } = useContext(CartContext);

  return (
    <div>

      {state.cart.length === 0 ? (
        <p>Empty</p>
      ) : (
        state.cart.map((item: any) => (
          <div key={item.id}>
            <p>{item.name}</p> {item.price} ×
            <input
              type="number"
              min="1"
              value={item.quantity}
              onChange={(e) =>
                dispatch({
                  type: "UPDATE_QUANTITY",
                  payload: { id: item.id, quantity: Number(e.target.value) },
                })
              }
            />
            <button
              onClick={() =>
                dispatch({ type: "REMOVE_FROM_CART", payload: item.id })
              }
            >
              remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}
