const express = require("express");
const router = express.Router();

const auth = require("../../middleware/authMiddleware");
const db = require("../../config/db");

router.get("/", auth, (req, res) => {
  const sql =
    "SELECT * FROM notices ORDER BY created_at DESC";

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);
  });
});

module.exports = router;