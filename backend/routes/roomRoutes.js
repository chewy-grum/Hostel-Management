const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const db = require("../config/db");

router.get("/", auth, (req, res) => {
  const sql =
    "SELECT room_no, course FROM students WHERE id=?";

  db.query(sql, [req.user.id], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(result[0]);
  });
});

module.exports = router;