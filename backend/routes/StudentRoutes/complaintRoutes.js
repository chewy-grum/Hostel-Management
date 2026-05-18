const express = require("express");

const router = express.Router();

const auth =
  require("../../middleware/authMiddleware");

const {
  addComplaint,
  getComplaints,
} = require(
  "../../controllers/complaintController"
);

router.post(
  "/",
  auth,
  addComplaint
);

router.get(
  "/",
  auth,
  getComplaints
);

module.exports = router;