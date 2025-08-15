// src/components/IngredientList/IngredientList.jsx
import React from "react";

const IngredientList = ({ ingredients, addToBurger }) => {
  return (
    <div>
      <h2>Ingredients</h2>
      <ul>
        {ingredients.map((ingredient, index) => (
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
              onClick={() => addToBurger(ingredient)}
            >
              +
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default IngredientList;