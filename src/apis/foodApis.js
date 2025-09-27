import axios from "axios";

import { API_URL } from "../config/config";

// const API_BASE = "http://localhost:8000/api/food";
const FOOD_API_URL = `${API_URL}food`;

console.log(API_URL, FOOD_API_URL);

// Fetch ingredient types
export const fetchIngredientTypes = async () => {
  const response = await axios.get(`${FOOD_API_URL}/ingredientTypes`);
  if (response.status !== 200)
    throw new Error("Failed to fetch ingredient types");
  return response.data;
};

// Fetch ingredients with pagination, search, and types
export const fetchIngredientsMDB = async (
  page,
  limit,
  search = "",
  types = []
) => {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
    search: encodeURIComponent(search),
  });

  if (types.length > 0) {
    params.append("type", types.join(","));
  }

  const response = await fetch(
    `${FOOD_API_URL}/ingredients?${params.toString()}`
  );

  if (!response.ok) throw new Error("Failed to fetch ingredients");
  return response.json();
};

// Fetch recipes by ingredients
// export const fetchRecipesByIngredients = async (ingredients) => {
//   try {
//     const response = await axios.post(`${FOOD_API_URL}/recipesByIngredients`, {
//       ingredients,
//     });
//     return response.data;
//   } catch (error) {
//     console.error("Error fetching recipes:", error);
//     throw error;
//   }
// };

export const fetchRecipesByIngredients = async (
  ingredients,
  page = 1,
  limit = 10
) => {
  try {
    const response = await axios.post(
      `${FOOD_API_URL}/recipesByIngredients?page=${page}&limit=${limit}`,
      { ingredients }
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching recipes:", error);
    throw error;
  }
};

// Fetch recipe details by id
export const fetchRecipeDetailsById = async (id) => {
  try {
    const response = await axios.get(`${FOOD_API_URL}/recipeDetails`, {
      params: { id },
    });

    return response.data;
  } catch (error) {
    console.error("Error fetching recipe details:", error);
    throw error;
  }
};
