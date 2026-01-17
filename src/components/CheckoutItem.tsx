export {};




















/*import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const CheckoutList: React.FC = () => {
  const cartContext = useContext(CartContext);
  if (!cartContext) return null;

  return (
    <div style={{ marginTop: 20 }}>
      {cartContext.cart.map(course => {
        const totalPrice = (course.price + (course.accommodation ? 500 : 0)) * (course.quantity || 1);
        return (
          <div
            key={course.id}
            style={{
              backgroundColor: "#b2f0f0",
              color: "#033333",
              borderRadius: 5,
              padding: 10,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 5,
              minWidth: 400
            }}
          >
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <span>{course.name}</span>
              <span>{course.price}€</span>
              <span>{course.duration}</span>
              <label style={{ display: "flex", alignItems: "center", gap: 5 }}>
                🏠
                <input
                  type="checkbox"
                  checked={course.accommodation || false}
                  onChange={() => cartContext.toggleAccommodation(course.id)}
                />
              </label>
              <div>
                <button onClick={() => cartContext.changeQuantity(course.id, -1)}>-</button>
                {course.quantity || 1}
                <button onClick={() => cartContext.changeQuantity(course.id, 1)}>+</button>
              </div>
            </div>
            <div>{totalPrice}€</div>
          </div>
        );
      })}
    </div>
  );
};

export default CheckoutList; */
