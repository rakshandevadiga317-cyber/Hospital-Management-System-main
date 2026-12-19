const express = require("express");
const router = express.Router();
const aiChatController = require("../controllers/AiChatController");

// AI Virtual Health Assistant endpoints
router.post("/api/ai/chat", aiChatController.handleChat);
router.get("/api/ai/status", aiChatController.getAiStatus);

module.exports = router;
