import React, { useContext, useState } from "react";
import { CartProvider, CartContext, Course } from "./context/CartContext";
import CourseList from "./components/CourseList";
import Cart from "./components/Cart";

const initialCourses: Course[] = [
  /*
  { id: "A1", name: "A1", price: 1000, duration: "1 месяц" },
  { id: "B1", name: "B1", price: 1500, duration: "2 месяца" },
  { id: "B2", name: "B2", price: 1500, duration: "2 месяца" },
  { id: "C1", name: "C1", price: 2000, duration: "2 месяца" },
  { id: "C2", name: "C2", price: 2000, duration: "2 месяца" },  */
  {
    id: "A1",
    name: "A1",
    price: 1000,
    duration: "1 Monat",
    image: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
    description: "Deutsch für Anfänger. Für einen kompletten Einstieg..",
  },
  {
    id: "B1",
    name: "B1",
    price: 1500,
    duration: "2 Monate",
    image: "https://cdn-icons-png.flaticon.com/512/3135/3135810.png",
    description: "УMittelstufe. Konversationsübungen und Grammatik..",
  },
  {
    id: "B2",
    name: "B2",
    price: 1500,
    duration: "2 Monate",
    image: "https://cdn-icons-png.flaticon.com/512/3135/3135815.png",
    description: "Fortgeschrittenes Niveau – sichere Sprachkenntnisse.",
  },
  {
    id: "C1",
    name: "C1",
    price: 2000,
    duration: "2 Monate",
    image: "https://cdn-icons-png.flaticon.com/512/3135/3135773.png",
    description: "Fast wie ein Muttersprachler: fundierte Grammatik, Stil, Konversation.",
  },
  {
    id: "C2",
    name: "C2",
    price: 2000,
    duration: "2 Monate",
    image: "https://cdn-icons-png.flaticon.com/512/3135/3135755.png",
    description: "Die höchste Stufe ist die professionelle Beherrschung der deutschen Sprache..",
  },
];

const AppContent: React.FC = () => {
  const cartContext = useContext(CartContext);
  const [courses, setCourses] = useState<Course[]>(initialCourses);

  // Новые данные для добавления курса
  //const [newCourseLevel, setNewCourseLevel] = useState<"A" | "B" | "C">("A");
  //const [newCourseQuantity, setNewCourseQuantity] = useState(1);
const [includeAccommodation, setIncludeAccommodation] = useState(false);
const [newCourseLevel, setNewCourseLevel] = useState<"A" | "B" | "C">("A");
const [newCourseName, setNewCourseName] = useState("");
const [newCoursePrice, setNewCoursePrice] = useState(1000);
const [newCourseDuration, setNewCourseDuration] = useState(1);
const addNewCourse = () => {
  const id = `${newCourseLevel}-${Date.now()}`;
  const newCourse: Course = {
  id,
  name: newCourseName
    ? `${newCourseLevel} – ${newCourseName}`
    : `${newCourseLevel} Kurs`, // теперь уровень всегда включён в название

    price: newCoursePrice, // берём стоимость из поля
    duration: `${newCourseDuration} ${newCourseDuration > 1 ? "Monate" : "Monat"}`, // длительность из счётчика
    quantity: 1,
    accommodation: includeAccommodation,
    image: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
    description: "Der Versuchskurs befindet sich in der Fehlersuche.", 
  };

  /*const addNewCourse = () => {
    let price = 1000;
    let duration = "1 Monat";

    if (newCourseLevel === "B") {
      price = 1500;
      duration = "2 Monaten";
    } else if (newCourseLevel === "C") {
      price = 2000;
      duration = "2 Monaten";
    }  

    const id = `${newCourseLevel}-${Date.now()}`;
    const newCourse: Course = {
      id,
      name: `${newCourseLevel} (neuer Kurs)`,
      price,
      duration,
      quantity: newCourseQuantity,
      accommodation: includeAccommodation,
      image: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png", // 🆕 картинка по умолчанию
      description: "Der Versuchskurs befindet sich in der Fehlersuche.", // 🆕 описание
    };  */

    setCourses([...courses, newCourse]);
      // Сброс формы после добавления
  setNewCourseName("");
  setNewCoursePrice(1000);
  setNewCourseDuration(1);
  };

  if (!cartContext) return null;

  return (
    <div style={{ padding: 20, minHeight: "100vh", backgroundColor: "#e6f2e6", position: "relative" }}>
      {/* Корзина сверху справа */}
      <Cart style={{ position: "absolute", top: 20, right: 20 }} />

    {/*  <h1 style={{ color: "#cdaa57ff" }}> Willkommen bei der Lingua Sprachschule! </h1> */}

<h1
  style={{
    color: "#cdaa57",         // золотистый оттенок
    fontWeight: "bold",       // жирный шрифт
    textAlign: "center",      // по центру
    marginTop: "20px",        // немного отступ сверху
  }}
  
>
  Willkommen bei der Lingua Sprachschule!
</h1>


    <p> Wählen Sie einen Kurs:
    </p>
      {/* <h1 style={{ color: "#0000ff", textAlign: "center", margin: "20px 0" }}>
         Willkommen bei der Lingua Sprachschule. Wählen Sie einen Kurs.
      </h1> */}

      {/* Верхняя полоска добавления нового курса */}

  <div
  style={{
    backgroundColor: "#ffffff",
    color: "#333",
    padding: "10px 15px",
    borderRadius: 5,
    display: "flex",
    gap: 5,
    alignItems: "center",
    marginBottom: 20,
    flexWrap:"wrap",
    //width: "100%",
    //boxSizing: "border-box",
  }}
>
  {/* Уровень курса */}
  <select
    value={newCourseLevel}
    onChange={e => setNewCourseLevel(e.target.value as "A" | "B" | "C")}
    style={{ padding:  3, width: 50 }} //5, border: "1px solid #ccc", borderRadius: 3, flex: 1 }}
  >
    <option value="A">A</option>
    <option value="B">B</option>
    <option value="C">C</option>
  </select>

  {/* Название курса */}
  <input
    type="text"
    placeholder="Kursname"
    value={newCourseName}
    onChange={e => setNewCourseName(e.target.value)}
    style={{ padding: 3, flex:1, minWidth: 100 }} //5, border: "1px solid #ccc", borderRadius: 3, flex: 2 }}
  />

  {/* Стоимость */}
  <input
    type="number"
    placeholder="Preis (€)"
    min={1}
    value={newCoursePrice}
    onChange={e => setNewCoursePrice(Number(e.target.value))}
    style={{ padding:  3, width: 80 }}//5, border: "1px solid #ccc", borderRadius: 3, width: 120 }}
  />

  {/* Количество месяцев */}
  <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
    <button onClick={() => setNewCourseDuration(Math.max(1, newCourseDuration - 1))}>-</button>
    <span>{newCourseDuration} Mon.</span>
    <button onClick={() => setNewCourseDuration(newCourseDuration + 1)}>+</button>
  </div>

  {/* Кнопка добавления курса */}
  <button
    onClick={addNewCourse}
    style={{
      backgroundColor: "#4d794d",
      color: "white",
      border: "none",
      padding: "5px 10px",
      borderRadius: 3,
    }}
  >

    Füge einen Kurs hinzu
  </button>
</div>


      {/* 
      <div
        style={{
          backgroundColor: "#eef3eeff",
          color: "white",
          padding: "10px 15px",
          borderRadius: 5,
          display: "flex",
          gap: 10,
          alignItems: "center",
          marginBottom: 20,
        }}
      >
       <select value={newCourseLevel} onChange={e => setNewCourseLevel(e.target.value as any)}>
          <option value="A">A</option>
          <option value="B">B</option>
          <option value="C">C</option>
        </select> 
        <input
          type="number"
          min={1}
          max={10}
          value={newCourseQuantity}
          onChange={e => setNewCourseQuantity(Number(e.target.value))}
          style={{ width: 50 }}
        />
        <label style={{ display: "flex", alignItems: "center", gap: 5 }}>
          🏠
          <input
            type="checkbox"
            checked={includeAccommodation}
            onChange={e => setIncludeAccommodation(e.target.checked)}
          />
        </label>
        <button
          onClick={addNewCourse}
          style={{
            backgroundColor: "#3b873bff",
            color: "white",
            border: "none",
            padding: "5px 10px",
            borderRadius: 3,
          }}
        >
          Добавить курс
        </button>
      </div>   */}

      {/* Карточки курсов */}
      <CourseList courses={courses} />

      {/* Нижние плашки */}
      <div style={{ marginTop: 20 }}>
        {cartContext.cart.map(course => {
          const months = course.duration.includes("2") ? 2 : 1;
          const totalPrice =
            (course.price + (course.accommodation ? 500 * months : 0)) * (course.quantity || 1);

          return (
            <div
              key={course.id}
              style={{
                backgroundColor: "#cdaa57ff",
                color: "#033333",
                borderRadius: 5,
                padding: 20,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 5,
                minWidth: 400,
              }}
            >
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <span>{course.name}</span>
                <span>{course.price}€</span>
                <span>{course.duration}</span>
                <label style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  🏠(500€/Monat)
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
    </div>
  );
};

const App: React.FC = () => {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
};

export default App;
