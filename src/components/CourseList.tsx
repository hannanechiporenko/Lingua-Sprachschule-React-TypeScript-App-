import React, { useContext } from "react";
import { Course, CartContext } from "../context/CartContext";

interface Props {
  courses: Course[];
}

const CourseList: React.FC<Props> = ({ courses }) => {
  const cartContext = useContext(CartContext);
  if (!cartContext) return null;

  const { addCourse } = cartContext;

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 20, justifyContent: "center" }}>
      {courses.map(course => (
        <div
          key={course.id}
          style={{
            backgroundColor: "#7ed07e",
            color: "white",
            padding: 15,
            borderRadius: 8,
            minWidth: 250,
            maxWidth: 300,
            display: "flex",
            flexDirection: "column",
            gap: 5,
            alignItems: "center",
            boxShadow: "0 3px 6px rgba(0,0,0,0.15)",
          }}
        >
          {course.image && (
            <img
              src={course.image}
              alt={course.name}
              style={{ width: "30%", borderRadius: 8, marginBottom: 8 }}
            />
          )}

          <h4>{course.name}</h4>

          {course.description && (
            <p style={{ fontSize: "0.9rem", color: "#eef", textAlign: "center" }}>
              {course.description}
            </p>
          )}

          <p>{course.price}€</p>
          <p>{course.duration}</p>

          <button
            style={{
              backgroundColor: "#3b7f41",
              color: "#fff",
              border: "none",
              padding: "5px 10px",
              borderRadius: 5,
              cursor: "pointer",
            }}
            onClick={() => addCourse(course)}
          >
            In den Warenkorb legen
          </button>
        </div>
      ))}
    </div>
  );
};

export default CourseList;





/*import React, { useContext } from "react";
import { Course, CartContext } from "../context/CartContext";

interface Props {
  courses: Course[];
}

const CourseList: React.FC<Props> = ({ courses }) => {

  
  const cartContext = useContext(CartContext);
  if (!cartContext) return null;

  const { addCourse, toggleAccommodation, changeQuantity } = cartContext;
    return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
      {courses.map(course => {
        const totalPrice = (course.quantity || 1) * (course.price + (course.accommodation ? 500 : 0));
        return (
          <div
            key={course.id}
            style={{
              backgroundColor: "#7ed07eff",
              color: "white",
              padding: 15,
              borderRadius: 8,
              minWidth: 250,
              display: "flex",
              flexDirection: "column",
              gap: 5
            }}
          >
            <h4>{course.name}</h4>
            <p>{course.price}€</p>
            <p>{course.duration}</p>                          */
            {/*   <label style={{ display: "flex", alignItems: "center", gap: 5 }}>
              🏠
              <input
                type="checkbox"
                checked={course.accommodation || false}
                onChange={() => toggleAccommodation(course.id)}
              /> 
               
            </label>
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <button onClick={() => changeQuantity(course.id, -1)}>-</button>
              {course.quantity || 1}
              <button onClick={() => changeQuantity(course.id, 1)}>+</button>
              <span>Итого: {totalPrice}€</span>
            </div>   */}


 /*           
            <button
              style={{ backgroundColor: "#3b7f41ff", color: "#fff", border: "none", padding: "5px 10px", borderRadius: 5 }}
              onClick={() => addCourse(course)}
            >
             In den Warenkorb legen
            </button>  
          </div>
        );
      })}
    </div>
  ); 
};

export default CourseList; */
