import axios from 'axios';

const BASE_URL = 'https://dummyjson.com/recipes';

export interface Recipe {
  id: number;
  name: string;
  cookTimeMinutes: number;
  image: string;
  tags?: string[];
  mealType?: string[];
}

export interface RecipeDetail extends Recipe {
  prepTimeMinutes: number;
  servings: number;
  difficulty: string;
  cuisine: string;
  caloriesPerServing: number;
  rating: number;
  reviewCount: number;
  ingredients: string[];
  instructions: string[];
}

/**
 * Fetch paginated recipe list, optionally filtered by tag
 */
export const getRecipes = async (tag?: string, limit = 50): Promise<Recipe[]> => {
  if (tag) {
    const { data } = await axios.get(`${BASE_URL}/tag/${tag}`);
    return data.recipes;
  }
  const { data } = await axios.get(
    `${BASE_URL}?limit=${limit}&select=id,name,image,cookTimeMinutes,tags,mealType`
  );
  return data.recipes;
};

/**
 * Fetch full recipe detail by id
 */
export const getRecipeById = async (id: number | string): Promise<RecipeDetail> => {
  const { data } = await axios.get(`${BASE_URL}/${id}`);
  return data;
};

/**
 * Fetch all available recipe tags
 */
export const getTags = async (): Promise<string[]> => {
  const { data } = await axios.get(`${BASE_URL}/tags`);
  return data;
};

/**
 * Fetch a random set of recipes for the home screen
 */
export const getRandomRecipes = async (
  skip: number,
  limit = 8
): Promise<Recipe[]> => {
  const { data } = await axios.get(
    `${BASE_URL}?limit=${limit}&skip=${skip}&select=id,name,image,cookTimeMinutes,tags,mealType`
  );
  return data.recipes;
};
