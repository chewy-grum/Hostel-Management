const db = require("../config/db");

const Fee = {

  createFee: (
    userId,
    studentId,
    roomType,
    paymentMethod,
    feeAmount,
    callback
  ) => {

    const sql =
      `INSERT INTO fees
      (student_id, room_type, payment_method, amount, status)
      VALUES (?, ?, ?, ?, ?)`;

    db.query(
      sql,
      [
        userId,
        roomType,
        paymentMethod,
        feeAmount,
        "Paid",
      ],
      callback
    );
  },
};

module.exports = Fee;