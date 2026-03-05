const axios = require('axios');
const CachedFood = require('../models/CachedFood');

const searchFoodUSDA = async (query) => {
    const apiKey = process.env.USDA_API_KEY;
    const url = `https://api.nal.usda.gov/fdc/v1/foods/search?api_key=${apiKey}&query=${query}&pageSize=10`;

    const response = await axios.get(url);
    return response.data;
};

const getFoodDetailsUSDA = async (fdcId) => {
    // Check cache first
    const cached = await CachedFood.findOne({ foodId: fdcId });
    if (cached) return cached;

    const apiKey = process.env.USDA_API_KEY;
    const url = `https://api.nal.usda.gov/fdc/v1/food/${fdcId}?api_key=${apiKey}`;

    const response = await axios.get(url);
    const food = response.data;

    // Helper to find nutrient value
    const getNutrient = (name) => {
        const nutrient = food.foodNutrients.find(n =>
            n.nutrient.name.toLowerCase().includes(name.toLowerCase())
        );
        return nutrient ? nutrient.amount : 0;
    };

    const calories = getNutrient('Energy');
    const protein = getNutrient('Protein');
    const fat = getNutrient('Total lipid');
    const carbs = getNutrient('Carbohydrate');

    const cachedEntry = await CachedFood.create({
        foodId: fdcId,
        foodName: food.description,
        caloriesPer100g: calories,
        proteinPer100g: protein,
        carbsPer100g: carbs,
        fatPer100g: fat,
        rawApiResponse: food
    });

    return cachedEntry;
};

module.exports = {
    searchFoodUSDA,
    getFoodDetailsUSDA
};
