import React from "react";

const CustomCourseForm: React.FC = () => null;

export default CustomCourseForm;



















// vremenn zagluchka

/*  import React, { useState, useContext } from "react";
import { Course, CartContext } from "../context/CartContext";

const CustomCourseForm: React.FC = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);
  const [duration, setDuration] = useState("");
  const cartContext = useContext(CartContext);

  if (!cartContext) return null;

  const handleAdd = () => {
    const newCourse: Course = {
      id: "custom-" + Date.now(),
      name,
      price,
      duration,
    };
    cartContext.addCourse(newCourse);
    setName(""); setPrice(0); setDuration("");
  };

  return (
    <div style={{ margin: "20px 0" }}>
      <h3>Добавить свой курс</h3>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <input type="number" placeholder="Preis" value={price} onChange={e => setPrice(+e.target.value)} />
      <input placeholder="Dauer" value={duration} onChange={e => setDuration(e.target.value)} />
      <button onClick={handleAdd}>Füge einen Kurs hinzu</button>
    </div>
  );
};

export default CustomCourseForm;  */
