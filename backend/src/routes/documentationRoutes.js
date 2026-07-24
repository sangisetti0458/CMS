const express = require("express");

const router = express.Router();

const documentationController = require("../controllers/documentationController");
const authMiddleware = require("../middleware/authMiddleware");

/* ==========================
   Public Routes
========================== */

// Get all published documentation
router.get(
  "/published",
  documentationController.getPublishedDocumentation
);

// Get single documentation by slug
router.get(
  "/slug/:slug",
  documentationController.getDocumentationBySlug
);

/* ==========================
   Admin Routes
========================== */

// Get all documentation (Admin)
router.get(
  "/",
  documentationController.getAllDocumentation
);

// Create documentation
router.post(
  "/",
  authMiddleware,
  documentationController.createDocumentation
);

router.get(
  "/:slug",
  documentationController.getDocumentationBySlug
);

// Update documentation
router.put(
  "/:id",
  authMiddleware,
  documentationController.updateDocumentation
);

// Delete documentation
router.delete(
  "/:id",
  authMiddleware,
  documentationController.deleteDocumentation
);

module.exports = router;