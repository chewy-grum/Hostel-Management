const express = require("express");
const cors = require("cors");

require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/StudentRoutes/authRoutes"));
app.use("/api/student", require("./routes/StudentRoutes/studentRoutes"));
app.use("/api/fees", require("./routes/StudentRoutes/feeRoutes"));
app.use("/api/complaints", require("./routes/StudentRoutes/complaintRoutes"));
app.use("/api/rooms", require("./routes/StudentRoutes/roomRoutes"));
app.use("/api/notices", require("./routes/StudentRoutes/noticeRoutes"));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `Server running on http://localhost:${PORT}`
  );
});