const Category = require("../models/category");

module.exports = {
  index,
  create,
};

async function index(req, res) {
  try {
    const categories = await Category.find({}).sort({ name: 1 });

    res.json(categories);
  } catch (err) {
    console.error("Error fetching categories:", err);
    res.status(500).json({
      message: "Failed to fetch categories",
    });
  }
}

async function create(req, res) {
  try {
    const name = req.body.name?.trim();

    if (!name) {
      return res.status(400).json({
        message: "Category name is required",
      });
    }

    if (name.length > 50) {
      return res.status(400).json({
        message: "Category name cannot exceed 50 characters",
      });
    }

    const normalizedName = name.toLowerCase();

    const existingCategory = await Category.findOne({
      normalizedName,
    });

    if (existingCategory) {
      return res.status(200).json(existingCategory);
    }

    const category = await Category.create({
      name,
      normalizedName,
    });

    res.status(201).json(category);
  } catch (err) {
    // Handle simultaneous attempts to create the same category.
    if (err.code === 11000) {
      const existingCategory = await Category.findOne({
        normalizedName: req.body.name.trim().toLowerCase(),
      });

      if (existingCategory) {
        return res.status(200).json(existingCategory);
      }
    }

    console.error("Error creating category:", err);
    res.status(500).json({
      message: "Failed to create category",
    });
  }
}
