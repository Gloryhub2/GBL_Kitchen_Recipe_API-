const express = require('express');
const router = express.Router();
const recipesController = require('../controllers/recipesController');

// Recipe API endpoints
// GET /recipes?category=Italian - filter by category
router.get('/', recipesController.getAllRecipes);
router.get('/:id', recipesController.getRecipeById);
router.post('/', recipesController.createRecipe);
router.patch('/:id', recipesController.patchRecipe);
router.delete('/:id', recipesController.deleteRecipe);

module.exports = router;
