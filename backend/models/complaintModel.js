const db = require("../config/db");

const Complaint = {

  createComplaint: (
    student_id,
    complaint,
    callback
  ) => {

    const sql =
      "INSERT INTO complaints(student_id, complaint) VALUES(?,?)";

    db.query(
      sql,
      [student_id, complaint],
      callback
    );
  },

  getComplaintsByStudent: (
    student_id,
    callback
  ) => {

    const sql =
      "SELECT * FROM complaints WHERE student_id=?";

    db.query(
      sql,
      [student_id],
      callback
    );
  },
};

module.exports = Complaint;