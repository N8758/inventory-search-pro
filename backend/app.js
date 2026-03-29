const express = require("express");
const cors = require("cors");

const searchRoutes = require("./routes/searchRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api", searchRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("Inventory Search API is running...");
});

module.exports = app;