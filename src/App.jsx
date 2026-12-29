import React, { useEffect, useState } from "react";
import { BrowserRouter, Link, NavLink, Route, Routes, useParams } from "react-router-dom";
import RecipeCard from "./components/RecipeCard.jsx";
import { SOUTH_INDIAN_RECIPES } from "./data/southIndianRecipes.js";
import { useRecipe, useRecipes } from "./hooks/useRecipes.js";

function BrandIdentity() {
  return (
    <>
      <svg className="brand-mark" viewBox="0 0 44 44" aria-hidden="true">
        <rect width="44" height="44" rx="15" fill="#405d4b" />
        <path d="M15 17c2-2 2-4 0-6m7 6c2-2 2-4 0-6m7 6c2-2 2-4 0-6" fill="none" stroke="#f3bd70" strokeLinecap="round" strokeWidth="2.3" />
        <path d="M10 22h24l-3 11H13z" fill="#fff8e9" />
        <path d="M10 22c1 4 5 6 12 6s11-2 12-6" fill="none" stroke="#d9774e" strokeLinecap="round" strokeWidth="2" />
        <path d="M16 36h12" fill="none" stroke="#f3bd70" strokeLinecap="round" strokeWidth="2" />
      </svg>
      <span className="brand-name">
        <span className="brand-rad">RAD</span>
        <span className="brand-kitchen">Kitchen</span>
      </span>
    </>
  );
}

function Navbar({ favouriteCount }) {
  return (
    <header className="topbar">
      <Link className="brand" to="/" aria-label="RAD Kitchen home">
        <BrandIdentity />
      </Link>
      <nav className="main-nav" aria-label="Main navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/recipes">Recipes</NavLink>
        <NavLink to="/favourites">
          Favourites <span className="nav-count">{favouriteCount}</span>
        </NavLink>
      </nav>
      <span className="topbar-note">A LITTLE INSPIRATION, EVERY DAY</span>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <Link className="brand footer-brand" to="/">
        <BrandIdentity />
      </Link>
      <p>Make something lovely.</p>
      <details className="photo-credits">
        <summary>Photo credits</summary>
        <ul className="photo-credits-list">
          {SOUTH_INDIAN_RECIPES.map(({ imageCredit }) => (
            <li key={imageCredit.source}>
              <span>{imageCredit.title} — {imageCredit.author}</span>
              <span className="photo-credit-links">
                <a href={imageCredit.source} target="_blank" rel="noreferrer">Source</a>
                {" · "}
                <a href={imageCredit.licenseUrl ?? "https://creativecommons.org/licenses/by-sa/4.0/"} target="_blank" rel="noreferrer">
                  {imageCredit.license}
                </a>
              </span>
            </li>
          ))}
        </ul>
      </details>
      <span>GOOD FOOD, GOOD MOOD <span className="accent">✳</span></span>
    </footer>
  );
}

function RecipeGrid({ recipes, favourites, onToggleFavourite }) {
  return (
    <div className="recipe-grid">
      {recipes.map((recipe) => (
        <RecipeCard
          key={recipe.idMeal}
          recipe={recipe}
          isFavourite={favourites.some((item) => item.idMeal === recipe.idMeal)}
          onToggleFavourite={onToggleFavourite}
        />
      ))}
    </div>
  );
}

function HomePage({ favourites, onToggleFavourite }) {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> YOUR NEXT GOOD THING STARTS HERE</p>
          <h1>Find joy in<br /><em>what’s cooking.</em></h1>
          <p className="hero-description">
            Fresh ideas, familiar favourites, and something delicious for
            whatever kind of day it is.
          </p>
          <Link className="button-link" to="/recipes">Find a recipe <span aria-hidden="true">↗</span></Link>
          <p className="hero-note"><span aria-hidden="true">✳</span> A pinch of inspiration goes a long way.</p>
        </div>
        <div className="hero-art" role="img" aria-label="Fresh ingredients ready to make a delicious meal">
          <div className="hero-art-label"><span>THE EVERYDAY</span><strong>table</strong></div>
          <span className="hero-art-caption">SIMPLE FOOD, SHARED OFTEN</span>
        </div>
        <span className="hero-index"><span>01</span> / GOOD THINGS</span>
      </section>

      <section className="home-intro">
        <div>
          <p className="eyebrow">A RECIPE FOR ANY MOOD</p>
          <h2>Craving something<br /><em>in particular?</em></h2>
        </div>
        <div className="home-intro-copy">
          <p>Search a world of dishes by name, find the details to make them at home, and save the ones you want to come back to.</p>
          
        </div>
      </section>

      <section className="featured-recipes" aria-labelledby="featured-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A FEW IDEAS FROM SOUTH INDIA</p>
            <h2 id="featured-title">
              South Indian recipes to <em>try.</em>{" "}
              <span className="recommended-label">(Recommended)</span>
            </h2>
          </div>
          <Link className="text-link" to="/recipes">Find something else <span aria-hidden="true">→</span></Link>
        </div>
        <RecipeGrid recipes={SOUTH_INDIAN_RECIPES} favourites={favourites} onToggleFavourite={onToggleFavourite} />
      </section>

      <section className="home-callout">
        <span className="callout-icon" aria-hidden="true">✳</span>
        <div>
          <p className="eyebrow">YOUR LITTLE RECIPE BOX</p>
          <h2>Keep the good ones close.</h2>
          <p>Tap the heart on any recipe to save it to your favourites.</p>
        </div>
        <Link className="text-link" to="/favourites">See favourites <span aria-hidden="true">↗</span></Link>
      </section>
    </main>
  );
}

function RecipesPage({ favourites, onToggleFavourite }) {
  const [input, setInput] = useState("");
  const [query, setQuery] = useState("");
  const { data, loading, error } = useRecipes(query);

  function handleSubmit(event) {
    event.preventDefault();
    setQuery(input.trim());
  }

  function searchFor(term) {
    setInput(term);
    setQuery(term);
  }

  return (
    <main className="page-main">
      <div className="page-heading">
        <div>
          <p className="eyebrow">A WORLD OF GOOD FOOD</p>
          <h1>Recipe <em>finder.</em></h1>
        </div>
        <p>Something comforting? Something new?<br />Let’s find just the thing.</p>
      </div>
      <form className="search-form" onSubmit={handleSubmit}>
        <label className="sr-only" htmlFor="recipe-search">Search recipes by name</label>
        <span className="search-icon" aria-hidden="true">⌕</span>
        <input
          id="recipe-search"
          type="search"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Try “chicken”, “pasta” or “curry”…"
          required
        />
        <button type="submit" disabled={loading}>Search recipes <span aria-hidden="true">→</span></button>
      </form>

      <section className="results-section" aria-live="polite">
        {loading ? (
          <LoadingState label="Finding something delicious…" />
        ) : error && data.length === 0 ? (
          <MessageState role="alert">{error}</MessageState>
        ) : query && data.length === 0 ? (
          <MessageState>
            <strong>No recipes found for “{query}”.</strong>
            <span>Try a different dish name.</span>
          </MessageState>
        ) : query ? (
          <>
            {error && <p className="search-warning" role="alert">{error}</p>}
            <div className="results-heading">
              <div><p className="eyebrow">HERE’S WHAT WE FOUND</p><h2>Recipes for “{query}”</h2></div>
              <span className="result-count">{data.length} {data.length === 1 ? "RECIPE" : "RECIPES"}</span>
            </div>
            <RecipeGrid recipes={data} favourites={favourites} onToggleFavourite={onToggleFavourite} />
          </>
        ) : (
          <div className="search-prompt">
            <span className="prompt-spark" aria-hidden="true">✳</span>
            <p className="eyebrow">PULL UP A CHAIR</p>
            <h2>What sounds good?</h2>
            <p>Search by dish name to find your next kitchen favourite.</p>
            <div className="quick-searches">
              <span>Popular searches</span>
              {["Chicken", "Pasta", "Vegetarian"].map((term) => (
                <button key={term} type="button" onClick={() => searchFor(term)}>
                  {term} <span aria-hidden="true">↗</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

function RecipeDetailPage({ favourites, onToggleFavourite }) {
  const { id } = useParams();
  const { data, loading, error } = useRecipe(id);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [id]);

  if (loading) {
    return <main className="page-main"><LoadingState label="Getting the recipe ready…" /></main>;
  }
  if (error) {
    return (
      <main className="page-main">
        <MessageState role="alert">{error}<Link className="text-link" to="/recipes">Back to recipes →</Link></MessageState>
      </main>
    );
  }
  if (!data) {
    return (
      <main className="page-main">
        <MessageState>We couldn’t find that recipe.<Link className="text-link" to="/recipes">Explore recipes →</Link></MessageState>
      </main>
    );
  }

  const ingredients = data.ingredients ?? Array.from({ length: 20 }, (_, index) => {
    const number = index + 1;
    const ingredient = data[`strIngredient${number}`]?.trim();
    const measure = data[`strMeasure${number}`]?.trim();
    return ingredient ? `${measure ? `${measure} ` : ""}${ingredient}` : null;
  }).filter(Boolean);
  const instructions = data.instructions ?? data.strInstructions?.split(/\r?\n/).filter((line) => line.trim()) ?? [];
  const isFavourite = favourites.some((item) => item.idMeal === data.idMeal);

  return (
    <main className="page-main detail-page">
      <Link className="back-link" to="/recipes"><span aria-hidden="true">←</span> Back to recipes</Link>
      <section className="detail-hero">
        {data.strMealThumb && !imageFailed && (
          <img src={data.strMealThumb} alt={data.strMeal} onError={() => setImageFailed(true)} />
        )}
        <div className="detail-overlay" />
        <div className="detail-title">
          <p className="eyebrow">{[data.strArea, data.strCategory].filter(Boolean).join(" · ") || "A GOOD THING TO MAKE"}</p>
          <h1>{data.strMeal}</h1>
          <button
            className={`save-button${isFavourite ? " saved" : ""}`}
            type="button"
            onClick={() => onToggleFavourite(data)}
            aria-pressed={isFavourite}
          >
            <span aria-hidden="true">{isFavourite ? "♥" : "♡"}</span>
            {isFavourite ? "Saved to favourites" : "Save to favourites"}
          </button>
        </div>
      </section>
      <div className="detail-content">
        <section className="ingredients-panel">
          <p className="eyebrow">GET YOUR BITS TOGETHER</p>
          <h2>Ingredients<span>.</span></h2>
          <ul>{ingredients.map((ingredient) => <li key={ingredient}>{ingredient}</li>)}</ul>
        </section>
        <section className="instructions-panel">
          <p className="eyebrow">LET’S MAKE IT</p>
          <h2>Method<span>.</span></h2>
          <div className="instructions">
            {instructions.map((line, index) => (
              <p key={`${index}-${line.slice(0, 24)}`}><span>{String(index + 1).padStart(2, "0")}</span>{line}</p>
            ))}
          </div>
          {data.strYoutube && (
            <a className="text-link" href={data.strYoutube} target="_blank" rel="noreferrer">
              Watch the video <span aria-hidden="true">↗</span>
            </a>
          )}
        </section>
      </div>
    </main>
  );
}

function FavouritesPage({ favourites, onToggleFavourite }) {
  return (
    <main className="page-main">
      <div className="page-heading">
        <div><p className="eyebrow">YOUR LITTLE RECIPE BOX</p><h1>Made to <em>keep.</em></h1></div>
        <p>{favourites.length ? `${favourites.length} recipe${favourites.length === 1 ? "" : "s"} saved for another day.` : "Save the recipes you love and find them here whenever you need a little inspiration."}</p>
      </div>
      {favourites.length ? (
        <RecipeGrid recipes={favourites} favourites={favourites} onToggleFavourite={onToggleFavourite} />
      ) : (
        <div className="empty-favourites">
          <span className="empty-heart" aria-hidden="true">♡</span>
          <p className="eyebrow">NOTHING SAVED JUST YET</p>
          <h2>Your next favourite is out there.</h2>
          <p>Explore recipes and tap the heart to keep the good ones close.</p>
          <Link className="button-link" to="/recipes">Find a recipe <span aria-hidden="true">↗</span></Link>
        </div>
      )}
    </main>
  );
}

function NotFoundPage() {
  return (
    <main className="page-main not-found">
      <p className="eyebrow">A LITTLE OFF THE MENU</p>
      <h1>We can’t find<br /><em>that page.</em></h1>
      <Link className="button-link" to="/">Back home <span aria-hidden="true">↗</span></Link>
    </main>
  );
}

function LoadingState({ label }) {
  return <div className="loading-state" role="status"><span className="spinner" /><p>{label}</p></div>;
}

function MessageState({ children, role }) {
  return <div className="message-state" role={role}>{children}</div>;
}

export default function App() {
  const [favourites, setFavourites] = useState([]);

  function toggleFavourite(recipe) {
    setFavourites((current) =>
      current.some((item) => item.idMeal === recipe.idMeal)
        ? current.filter((item) => item.idMeal !== recipe.idMeal)
        : [...current, recipe],
    );
  }

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar favouriteCount={favourites.length} />
        <Routes>
          <Route path="/" element={<HomePage favourites={favourites} onToggleFavourite={toggleFavourite} />} />
          <Route path="/recipes" element={<RecipesPage favourites={favourites} onToggleFavourite={toggleFavourite} />} />
          <Route path="/recipes/:id" element={<RecipeDetailPage favourites={favourites} onToggleFavourite={toggleFavourite} />} />
          <Route path="/favourites" element={<FavouritesPage favourites={favourites} onToggleFavourite={toggleFavourite} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
