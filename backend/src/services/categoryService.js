const Category = require("../models/Category");
const slugify = require("slugify");

const createCategory = async (data) => {
  const { name, description } = data;

  // Check if category already exists
  const existingCategory = await Category.findOne({ name });

  if (existingCategory) {
    throw new Error("Category already exists");
  }

  // Generate slug
  const slug = slugify(name, {
    lower: true,
    strict: true,
  });

  const category = await Category.create({
    name,
    slug,
    description,
  });

  return category;
};

const getAllCategories = async () => {
  return await Category.find().sort({ createdAt: -1 });
};

const updateCategory = async (id, data) => {
  const { name, description, isActive } = data;

  const category = await Category.findById(id);

  if (!category) {
    throw new Error("Category not found");
  }

  if (name) {
    category.name = name;
    category.slug = slugify(name, {
      lower: true,
      strict: true,
    });
  }

  if (description !== undefined) {
    category.description = description;
  }

  if (typeof isActive === "boolean") {
    category.isActive = isActive;
  }

  await category.save();

  return category;
};

const deleteCategory = async (id) => {
  const category = await Category.findById(id);

  if (!category) {
    throw new Error("Category not found");
  }

  await category.deleteOne();

  return;
};

module.exports = {
  createCategory,
  getAllCategories,
  updateCategory,
  deleteCategory,
};