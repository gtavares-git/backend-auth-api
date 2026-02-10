const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");

router.get("/me", authMiddleware, (req, res) => {
  return res.json({
    success: true,
    message: "Protected route accessed",
    data: req.user,
  });
});

module.exports = router;
