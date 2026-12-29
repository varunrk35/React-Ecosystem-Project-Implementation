import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function RecipeCard({ recipe, isFavourite, onToggleFavourite }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className="recipe-card">
      <Link
        className="recipe-image-link"
        to={`/recipes/${recipe.idMeal}`}
        aria-label={`View ${recipe.strMeal} recipe`}
      >
        {recipe.strMealThumb && !imageFailed ? (
          <img
            className="recipe-image"
            src={recipe.strMealThumb}
            alt={recipe.strMeal}
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <span className="recipe-image-placeholder" aria-hidden="true">
            <span>RAD KITCHEN</span>
            <strong>{recipe.strMeal}</strong>
            <span>SOUTH INDIAN TABLE</span>
          </span>
        )}
        <span className="image-arrow" aria-hidden="true">↗</span>
      </Link>
      <div className="recipe-card-body">
        <p className="recipe-meta">
          {recipe.strArea || "WORLD KITCHEN"}
          {recipe.strCategory && <> <span aria-hidden="true">·</span> {recipe.strCategory}</>}
        </p>
        <div className="recipe-title-row">
          <h2><Link to={`/recipes/${recipe.idMeal}`}>{recipe.strMeal}</Link></h2>
          <button
            className={`heart-button${isFavourite ? " is-favourite" : ""}`}
            type="button"
            onClick={() => onToggleFavourite(recipe)}
            aria-label={`${isFavourite ? "Remove" : "Save"} ${recipe.strMeal} ${isFavourite ? "from" : "to"} favourites`}
            aria-pressed={isFavourite}
          >
            {isFavourite ? "♥" : "♡"}
          </button>
        </div>
        <Link className="recipe-link" to={`/recipes/${recipe.idMeal}`}>
          See the recipe <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
