// src/components/BurgerStack/BurgerStack.jsx
import React from "react";

const BurgerStack = ({ stack, removeFromBurger }) => {
  return (
    <div>
      <h2>Your Burger</h2>
      <ul>
        {stack.map((ingredient, index) => (
          <li
            key={index}
            style={{
              backgroundColor: ingredient.color,
              padding: "5px",
              marginBottom: "5px"
            }}
          >
            {ingredient.name}
            <button
              style={{ marginLeft: "10px" }}
              onClick={() => removeFromBurger(index)}
            >
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BurgerStack;