// Business logic for recipe operations

const validateRecipeData = (recipeData) => {
  if (!recipeData || typeof recipeData !== 'object') {
    return { valid: false, error: 'Recipe data must be an object.' };
  }

  const { title, ingredients, instructions, cookingTime, difficulty, category } = recipeData;

  if (!title || title.trim() === '') {
    return { valid: false, error: 'Recipe title is required.' };
  }

  if (!Array.isArray(ingredients) || ingredients.length === 0) {
    return { valid: false, error: 'Ingredients must be a non-empty array.' };
  }

  if (ingredients.some((item) => typeof item !== 'string' || item.trim() === '')) {
    return { valid: false, error: 'All ingredients must be non-empty strings.' };
  }

  if (!Array.isArray(instructions) || instructions.length === 0) {
    return { valid: false, error: 'Instructions must be a non-empty array.' };
  }

  if (instructions.some((item) => typeof item !== 'string' || item.trim() === '')) {
    return { valid: false, error: 'All instructions must be non-empty strings.' };
  }

  if (cookingTime === undefined || cookingTime === null) {
    return { valid: false, error: 'Cooking time is required.' };
  }

  if (typeof cookingTime !== 'number' || Number.isNaN(cookingTime)) {
    return { valid: false, error: 'Cooking time must be a number.' };
  }

  if (cookingTime <= 0) {
    return { valid: false, error: 'Cooking time must be a positive number.' };
  }

  if (!difficulty || !['easy', 'medium', 'hard'].includes(difficulty.toLowerCase())) {
    return { valid: false, error: 'Difficulty must be one of: easy, medium, hard.' };
  }

  if (!category || category.trim() === '') {
    return { valid: false, error: 'Category is required.' };
  }

  return { valid: true };
};

const validateRecipeUpdate = (updates) => {
  if (!updates || typeof updates !== 'object') {
    return { valid: false, error: 'Update payload must be an object.' };
  }

  if (updates.title !== undefined && (!updates.title || updates.title.trim() === '')) {
    return { valid: false, error: 'Title cannot be empty.' };
  }

  if (updates.ingredients !== undefined) {
    if (!Array.isArray(updates.ingredients) || updates.ingredients.length === 0) {
      return { valid: false, error: 'Ingredients must be a non-empty array.' };
    }

    if (updates.ingredients.some((item) => typeof item !== 'string' || item.trim() === '')) {
      return { valid: false, error: 'All ingredients must be non-empty strings.' };
    }
  }

  if (updates.instructions !== undefined) {
    if (!Array.isArray(updates.instructions) || updates.instructions.length === 0) {
      return { valid: false, error: 'Instructions must be a non-empty array.' };
    }

    if (updates.instructions.some((item) => typeof item !== 'string' || item.trim() === '')) {
      return { valid: false, error: 'All instructions must be non-empty strings.' };
    }
  }

  if (updates.cookingTime !== undefined) {
    if (typeof updates.cookingTime !== 'number' || Number.isNaN(updates.cookingTime)) {
      return { valid: false, error: 'Cooking time must be a number.' };
    }

    if (updates.cookingTime <= 0) {
      return { valid: false, error: 'Cooking time must be a positive number.' };
    }
  }

  if (updates.difficulty !== undefined) {
    if (!updates.difficulty || !['easy', 'medium', 'hard'].includes(updates.difficulty.toLowerCase())) {
      return { valid: false, error: 'Difficulty must be one of: easy, medium, hard.' };
    }
  }

  if (updates.category !== undefined && (!updates.category || updates.category.trim() === '')) {
    return { valid: false, error: 'Category cannot be empty.' };
  }

  return { valid: true };
};

module.exports = {
  validateRecipeData,
  validateRecipeUpdate,
};
