import React, { useContext, CSSProperties } from "react";
import { CartContext } from "../context/CartContext";

interface Props {
  style?: CSSProperties;
}

const Cart: React.FC<Props> = ({ style }) => {
  const cartContext = useContext(CartContext);
  if (!cartContext) return null;

  const total = cartContext.cart.reduce(
    (sum, course) =>
      sum + (course.price + (course.accommodation ? 500 : 0)) * (course.quantity || 1),
    0
  );

  return (
    <div
      style={{
        padding: "5px 10px",
        backgroundColor: "#4d794d",
        color: "white",
        borderRadius: 5,
        fontWeight: 600,
        ...style
      }}
    >
      🛒Gesamt: {total}€
    </div>
  );
};

export default Cart;
/*<h3 style={{ fontSize: "1.5rem" }}>🛍️ Корзина</h3>
*/