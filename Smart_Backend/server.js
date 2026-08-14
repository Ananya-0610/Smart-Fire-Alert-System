const contactRoutes = require("./routes/contactRoutes");

require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const reportRoutes = require("./routes/reportRoutes");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());
app.use("/api/contacts", contactRoutes);
app.get("/", (req, res) => {
  res.send("Smart Fire Alert Backend is Running!");
});

app.use("/api/reports", reportRoutes);
app.use("/api/devices", require("./routes/deviceRoutes"));
app.use("/api/settings", require("./routes/settingRoutes"));
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});