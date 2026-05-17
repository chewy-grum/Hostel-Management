const Complaint =
  require("../models/ComplaintModel");

exports.addComplaint = (
  req,
  res
) => {

  const { complaint } = req.body;

  Complaint.createComplaint(
    req.user.id,
    complaint,
    (err, result) => {

      if (err) {

        return res
          .status(500)
          .json(err);
      }

      res.json({
        message:
          "Complaint Submitted",
      });
    }
  );
};

exports.getComplaints = (
  req,
  res
) => {

  Complaint.getComplaintsByStudent(
    req.user.id,
    (err, result) => {

      if (err) {

        return res
          .status(500)
          .json(err);
      }

      res.json(result);
    }
  );
};