const Category = require("../models/Category");
const Documentation = require("../models/Documentation");

const getDashboardStats = async () => {
  const categories = await Category.countDocuments();

  const documentation = await Documentation.countDocuments();

  const published = await Documentation.countDocuments({
    isPublished: true,
  });

  const drafts = await Documentation.countDocuments({
    isPublished: false,
  });

  return {
    categories,
    documentation,
    published,
    drafts,
  };
};

module.exports = {
  getDashboardStats,
};