const { prompts } = require("../models/promptModel");
const { incrementView } = require("../services/viewService");

exports.getAllPrompts = (req, res) => {
  res.json(prompts);
};

exports.createPrompt = (req, res) => {
  const { title, content, complexity } = req.body;

  const newPrompt = {
    id: Date.now(),
    title,
    content,
    complexity,
    created_at: new Date(),
  };

  prompts.push(newPrompt);
  res.json(newPrompt);
};

exports.getPromptById = (req, res) => {
  const prompt = prompts.find((p) => p.id == req.params.id);

  if (!prompt) return res.status(404).json({ error: "Not found" });

  const view_count = incrementView(prompt.id);

  res.json({ ...prompt, view_count });
};
