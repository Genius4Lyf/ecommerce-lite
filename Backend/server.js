const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const errorHandler = require("./middlewares/errorMiddleware");

dotenv.config();

const app = express();
app.use(express.json());

// Health Check
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.get("/status", (req, res) => {
  const uptime = process.uptime();
  const timestamp = new Date();
  res.status(200).json({ uptime: `${uptime.toFixed(2)}s`, timestamp });
});

// Placeholder Product Route
const productRoutes = require("./routes/productRoutes");
app.use("/api/products", productRoutes);

app.use(errorHandler);

dotenv.config({ path: "./config.env" });
const DB = process.env.DATABASE.replace(
  "<PASSWORD>",
  process.env.DATABASE_PASSWORD
);

// CONNECTING THE DATABASE TO THE APP (DATABASE RELATED)
mongoose
  .connect(DB)
  .then((con) => {
    console.log("the connection is successfully made");
  })
  .catch((err) => console.log(err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
