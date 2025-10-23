import { createContext, useReducer, type ReactNode } from "react";

export const CartContext = createContext<any>(null);

const initialState = {
  cart: [],
};

function cartReducer(state: any, action: any) {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existing = state.cart.find(
        (item: any) => item.id === action.payload.id
      );
      if (existing) {
        return {
          ...state,
          cart: state.cart.map((item: any) =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      return {
        ...state,
        cart: [...state.cart, { ...action.payload, quantity: 1 }],
      };
    }

    case "UPDATE_QUANTITY": {
      return {
        ...state,
        cart: state.cart.map((item: any) =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
      };
    }

    case "REMOVE_FROM_CART": {
      return {
        ...state,
        cart: state.cart.filter((item: any) => item.id !== action.payload),
      };
    }

    default:
      return state;
  }
}

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};
