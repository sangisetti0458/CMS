const express = require("express");
const router = express.Router();

const { create, getAll, update,
  remove, } = require("../controllers/categoryController");
const protect = require("../middleware/authMiddleware");

router.post("/", protect, create);
router.get("/", protect, getAll);
router.put("/:id", protect, update);
router.delete("/:id", protect, remove);

module.exports = router;