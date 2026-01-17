
const CourseCard = () => null;
export default CourseCard;
















/*import React, { useContext } from "react";
import { Course, CartContext } from "../context/CartContext";
interface Props {
  course: Course;
}

const CourseCard: React.FC<Props> = ({ course }) => {
  const cartContext = useContext(CartContext);
  if (!cartContext) return null;

  const { addCourse } = cartContext;

  return (
    <div style={{ border: "1px solid #ccc", padding: 10, borderRadius: 5, width: 150 }}>
      <h4>{course.name}</h4>
      <p>{course.duration}</p>
      <p>{course.price}€</p>
      <button onClick={() => addCourse(course)}>In den Warenkorb legen</button>
    </div>
  );
};

export default CourseCard;
*/
