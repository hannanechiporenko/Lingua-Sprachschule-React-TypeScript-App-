import React, { createContext, useState } from "react";

export interface Course {
  id: string;
  name: string;
  price: number;
  duration: string;
  quantity?: number;
  accommodation?: boolean;
  image?: string;        // 🖼️ Картинка
  description?: string;  // 📄 Описание
}

interface CartContextType {
  cart: Course[];
  addCourse: (course: Course) => void;
  toggleAccommodation: (id: string) => void;
  changeQuantity: (id: string, delta: number) => void;
}

export const CartContext = createContext<CartContextType | null>(null);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<Course[]>([]);
// in warenkorb addCourse
  const addCourse = (course: Course) => {
    setCart(prev => {
      // Если курс уже в корзине, увеличиваем количество
      const existing = prev.find(c => c.id === course.id);
      if (existing) {
        return prev.map(c =>
          c.id === course.id
            ? { ...c, quantity: (c.quantity || 1) + 1 }
            : c
        );
      }
      return [...prev, { ...course, quantity: 1, accommodation: false }];
    });
  };
//unterkunftkostrn
  const toggleAccommodation = (id: string) => {
    setCart(prev =>
      prev.map(c =>
        c.id === id ? { ...c, accommodation: !c.accommodation } : c
      )
    );
  };
//Schalter            -1+
  const changeQuantity = (id: string, delta: number) => {
    setCart(prev =>
      prev.map(c =>
        c.id === id
          ? { ...c, quantity: Math.max(1, (c.quantity || 1) + delta) }
          : c
      )
    );
  };

  return (
    <CartContext.Provider value={{ cart, addCourse, toggleAccommodation, changeQuantity }}>
      {children}
    </CartContext.Provider>
  );
};
