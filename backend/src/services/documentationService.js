const Documentation = require("../models/Documentation");
const slugify = require("slugify");

const getAllDocumentation = async () => {
  return await Documentation.find().populate("category", "name");
};

const getPublishedDocumentation = async () => {
  return await Documentation.find({ isPublished: true })
    .populate("category", "name")
    .sort({ createdAt: -1 });
};

const createDocumentation = async (data) => {
  const { title, category, content, isPublished } = data;

  const slug = slugify(title, {
    lower: true,
    strict: true,
  });

  return await Documentation.create({
    title,
    slug,
    category,
    isPublished,
    blocks: [
      {
        type: "paragraph",
        content,
      },
    ],
  });
};

const updateDocumentation = async (id, data) => {
  return await Documentation.findByIdAndUpdate(id, data, {
    new: true,
  });
};

const deleteDocumentation = async (id) => {
  return await Documentation.findByIdAndDelete(id);
};

const getDocumentationBySlug = async (slug) => {
  return await Documentation.findOne({
    slug,
  }).populate("category");
};

module.exports = {
  getAllDocumentation,
  getPublishedDocumentation,
  getDocumentationBySlug,
  createDocumentation,
  updateDocumentation,
  deleteDocumentation,
};