const documentationService = require("../services/documentationService");

const getAllDocumentation = async (req, res) => {
  try {
    const documentation = await documentationService.getAllDocumentation();

    res.status(200).json({
      success: true,
      documentation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getPublishedDocumentation = async (req, res) => {
  try {
    const documentation =
      await documentationService.getPublishedDocumentation();

    res.status(200).json({
      success: true,
      documentation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const createDocumentation = async (req, res) => {
  try {
    const documentation = await documentationService.createDocumentation(req.body);

    res.status(201).json({
      success: true,
      documentation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateDocumentation = async (req, res) => {
  try {
    const documentation = await documentationService.updateDocumentation(
      req.params.id,
      req.body
    );

    res.status(200).json({
      success: true,
      documentation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteDocumentation = async (req, res) => {
  try {
    await documentationService.deleteDocumentation(req.params.id);

    res.status(200).json({
      success: true,
      message: "Documentation deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getDocumentationBySlug = async (req, res) => {
  try {
    const documentation =
      await documentationService.getDocumentationBySlug(req.params.slug);

    if (!documentation) {
      return res.status(404).json({
        success: false,
        message: "Documentation not found",
      });
    }

    res.status(200).json({
      success: true,
      documentation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getAllDocumentation,
  getPublishedDocumentation,
  getDocumentationBySlug,
  createDocumentation,
  updateDocumentation,
  deleteDocumentation,
};