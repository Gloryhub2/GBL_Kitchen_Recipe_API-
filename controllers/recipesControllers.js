// Controller functions manage the request/response cycle for recipe routes

const Recipe = require('../models/recipeModel');
const recipeService = require('../services/recipeService');

const getAllRecipes = async (req, res) => {
  try {
    const { category } = req.query;
    let query = {};

    if (category) {
      query.category = { $regex: category, $options: 'i' };
    }

    const recipes = await Recipe.find(query);
    res.json(recipes);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve recipes.' });
  }
};

const getRecipeById = async (req, res) => {
  try {
    const { id } = req.params;
    const recipe = await Recipe.findById(id);

    if (!recipe) {
      return res.status(404).json({ error: 'Recipe not found.' });
    }

    res.json(recipe);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve recipe.' });
  }
};

const createRecipe = async (req, res) => {
  try {
    const recipeData = req.body;
    const validation = recipeService.validateRecipeData(recipeData);

    if (!validation.valid) {
      return res.status(400).json({ error: validation.error });
    }

    const newRecipe = new Recipe(recipeData);
    const savedRecipe = await newRecipe.save();

    res.status(201).json(savedRecipe);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: 'Failed to create recipe.' });
  }
};

const patchRecipe = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const validation = recipeService.validateRecipeUpdate(updates);
    if (!validation.valid) {
      return res.status(400).json({ error: validation.error });
    }

    const recipe = await Recipe.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!recipe) {
      return res.status(404).json({ error: 'Recipe not found.' });
    }

    res.json(recipe);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: 'Failed to update recipe.' });
  }
};

const deleteRecipe = async (req, res) => {
  try {
    const { id } = req.params;
    const recipe = await Recipe.findByIdAndDelete(id);

    if (!recipe) {
      return res.status(404).json({ error: 'Recipe not found.' });
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete recipe.' });
  }
};

module.exports = {
  getAllRecipes,
  getRecipeById,
  createRecipe,
  patchRecipe,
  deleteRecipe,
};
