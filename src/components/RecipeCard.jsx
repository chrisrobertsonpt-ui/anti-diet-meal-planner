import React from 'react';
import './RecipeCard.css';
import { Clock, Flame } from 'lucide-react';

const RecipeCard = ({ recipe, onSwap }) => {
  const [expanded, setExpanded] = React.useState(false);

  return (
    <div className="recipe-card">
      <div className="recipe-header">
        <h4>{recipe.name}</h4>
        <div className="recipe-stats">
          <span className="stat">
            <Flame size={14} /> {recipe.calories} cal
          </span>
          <span className="stat">
            {recipe.protein}g protein
          </span>
        </div>
      </div>

      <div className="macros">
        <div className="macro">
          <span className="label">Protein</span>
          <span className="value">{recipe.protein}g</span>
        </div>
        <div className="macro">
          <span className="label">Carbs</span>
          <span className="value">{recipe.carbs}g</span>
        </div>
        <div className="macro">
          <span className="label">Fats</span>
          <span className="value">{recipe.fats}g</span>
        </div>
      </div>

      {expanded && (\n        <div className=\"recipe-details\">\n          <div className=\"section\">\n            <h5>Ingredients</h5>\n            <ul>\n              {recipe.ingredients.map((ing, i) => (\n                <li key={i}>{ing}</li>\n              ))}\n            </ul>\n          </div>\n\n          <div className=\"section\">\n            <h5>Method</h5>\n            <p>{recipe.method}</p>\n          </div>\n\n          <div className=\"meta\">\n            <span><Clock size={14} /> {recipe.prepTime} mins</span>\n            <span>Serves {recipe.servingSize}</span>\n          </div>\n        </div>\n      )}\n\n      <div className=\"recipe-actions\">\n        <button\n          className=\"btn-expand\"\n          onClick={() => setExpanded(!expanded)}\n        >\n          {expanded ? 'Hide Details' : 'View Recipe'}\n        </button>\n        {onSwap && (\n          <button className=\"btn-swap\" onClick={onSwap}>\n            Swap\n          </button>\n        )}\n      </div>\n    </div>\n  );\n};\n\nexport default RecipeCard;
