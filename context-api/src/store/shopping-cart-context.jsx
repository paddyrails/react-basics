import { useReducer, useState } from "react";
import { DUMMY_PRODUCTS } from "../dummy-products";
import { CartContext } from "./CartContext";

function shoppoingCartReducer(state, action) {
  if (action.type == "ADD_ITEM") {
    const updatedItems = [...state.items];
    const id = action.payload;

    const existingCartItemIndex = updatedItems.findIndex(
      (cartItem) => cartItem.id === id,
    );
    const existingCartItem = updatedItems[existingCartItemIndex];

    if (existingCartItem) {
      const updatedItem = {
        ...existingCartItem,
        quantity: existingCartItem.quantity + 1,
      };
      updatedItems[existingCartItemIndex] = updatedItem;
    } else {
      const product = DUMMY_PRODUCTS.find((product) => product.id === id);
      updatedItems.push({
        id: id,
        name: product.title,
        price: product.price,
        quantity: 1,
      });
    }
    return {
      items: updatedItems,
    };
  }

  if (action.type === "UPDATE_ITEM") {
    const updatedItems = [...state.items];
    const productId = action.payload.productId;
    const amount = action.payload.amount;
    const updatedItemIndex = updatedItems.findIndex(
      (item) => item.id === productId,
    );

    const updateItem = {
      ...updatedItems[updatedItemIndex],
    };

    updateItem.quantity += amount;

    if (updateItem.quantity <= 0) {
      updatedItems.splice(updatedItemIndex, 1);
    } else {
      updatedItems[updatedItemIndex] = updateItem;
    }

    return {
      items: updatedItems,
    };
  }

  return state;
}

export default function CartContextProvider({ children }) {
  const [shoppingCartState, shoppingCartDispatch] = useReducer(
    shoppoingCartReducer,
    {
      items: [],
    },
  );

  function handleAddItemTOCart(id) {
    shoppingCartDispatch({ type: "ADD_ITEM", payload: id });
  }

  function handleUpdateCartItemQuantity(productId, amount) {
    shoppingCartDispatch({
      type: "UPDATE_ITEM",
      payload: { productId, amount },
    });
  }

  const ctxValue = {
    items: shoppingCartState.items,
    addItemToCart: handleAddItemTOCart,
    updateCartItem: handleUpdateCartItemQuantity,
    products: DUMMY_PRODUCTS,
  };

  return (
    <CartContext.Provider value={ctxValue}>{children}</CartContext.Provider>
  );
}
