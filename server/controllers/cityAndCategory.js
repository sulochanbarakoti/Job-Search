const { City, Category } = require("../modules/cityAndCategory");

const createCategory = async (req, res) => {
  try {
    const { category } = req.body;
    const match = await Category.findOne({ category });
    if (match) {
      return res.status(409).json({ msg: "This category already exists" });
    }
    const savedCategory = await Category.create({ category });
    res.status(201).json({ msg: "Category added!", category: savedCategory });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Unable to add category." });
  }
};

const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find();
    res.status(200).json(categories);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Unable to load categories." });
  }
};

const deleteCategory = async (req, res) => {
  try {
    const deletedCategory = await Category.findByIdAndDelete(req.params.id);
    if (!deletedCategory) {
      return res.status(404).json({ msg: "Category not found." });
    }
    res.status(200).json({ msg: "Category deleted successfully." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Unable to delete category." });
  }
};

const addCity = async (req, res) => {
  try {
    const { city } = req.body;
    const match = await City.findOne({ city });
    if (match) {
      return res.status(409).json({ msg: "This city already exists" });
    }
    const createdCity = await City.create({ city });
    res.status(201).json({
      msg: "City added successfully.",
      city: createdCity,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Unable to add city." });
  }
};

const getAllCities = async (req, res) => {
  try {
    const cities = await City.find();
    res.status(200).json(cities);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Unable to load cities." });
  }
};

const deleteCity = async (req, res) => {
  try {
    const deletedCity = await City.findByIdAndDelete(req.params.id);
    if (!deletedCity) {
      return res.status(404).json({ msg: "City not found." });
    }
    res.status(200).json({ msg: "City deleted successfully." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Unable to delete city." });
  }
};

module.exports = {
  createCategory,
  getAllCategories,
  deleteCategory,
  addCity,
  getAllCities,
  deleteCity,
};
