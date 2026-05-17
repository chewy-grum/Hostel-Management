const Student = require("../models/StudentModel");

exports.getProfile = (req, res) => {

  Student.findById(
    req.user.id,
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }
      res.json(result[0]);
    }
  );
};