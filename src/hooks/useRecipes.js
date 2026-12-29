import { useEffect, useState } from "react";
import axios from "axios";
import { SOUTH_INDIAN_RECIPES } from "../data/southIndianRecipes.js";

const API_URL = "https://www.themealdb.com/api/json/v1/1";

export function useRecipes(query) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const search = query.trim();
    if (!search) {
      setData([]);
      setLoading(false);
      setError("");
      return undefined;
    }

    const localMatches = SOUTH_INDIAN_RECIPES.filter((recipe) =>
      recipe.strMeal.toLowerCase().includes(search.toLowerCase()),
    );
    const controller = new AbortController();
    setLoading(true);
    setError("");

    axios
      .get(`${API_URL}/search.php`, {
        params: { s: search },
        signal: controller.signal,
      })
      .then(({ data: response }) => {
        const recipes = new Map(localMatches.map((recipe) => [recipe.idMeal, recipe]));
        (response.meals ?? []).forEach((recipe) => recipes.set(recipe.idMeal, recipe));
        setData(Array.from(recipes.values()));
      })
      .catch((requestError) => {
        if (!axios.isCancel(requestError)) {
          setData(localMatches);
          setError(
            localMatches.length
              ? "Online search is unavailable; showing matching RAD Kitchen recipes."
              : "We couldn’t load recipes right now. Please try again.",
          );
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [query]);

  return { data, loading, error };
}

export function useRecipe(id) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const localRecipe = SOUTH_INDIAN_RECIPES.find((recipe) => recipe.idMeal === id);
    if (localRecipe) {
      setData(localRecipe);
      setLoading(false);
      setError("");
      return undefined;
    }

    const controller = new AbortController();
    setData(null);
    setLoading(true);
    setError("");

    axios
      .get(`${API_URL}/lookup.php`, {
        params: { i: id },
        signal: controller.signal,
      })
      .then(({ data: response }) => setData(response.meals?.[0] ?? null))
      .catch((requestError) => {
        if (!axios.isCancel(requestError)) {
          setError("We couldn’t load this recipe. Please try again.");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [id]);

  return { data, loading, error };
}
