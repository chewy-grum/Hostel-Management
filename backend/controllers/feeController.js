const Fee =
  require("../models/FeeModel");

exports.payFees = (
  req,
  res
) => {

  const {
    studentId,
    roomType,
    paymentMethod,
    feeAmount,
  } = req.body;

  Fee.createFee(
    req.user.id,
    studentId,
    roomType,
    paymentMethod,
    feeAmount,
    (err, result) => {

      if (err) {
        return res
          .status(500)
          .json(err);
      }

      res.json({
        message:
          "Fees Paid Successfully",
      });
    }
  );
};