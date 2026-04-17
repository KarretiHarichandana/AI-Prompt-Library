const express = require("express");
const router = express.Router();

const {
  getAllPrompts,
  createPrompt,
  getPromptById,
} = require("../controllers/promptController");

router.get("/", getAllPrompts);
router.post("/", createPrompt);
router.get("/:id", getPromptById);

module.exports = router;
