const express = require("express");
const customError = require("./utils/customError");
const app = express();

app.get("/", (req, res) => {
  res.json({ message: "API Panel" });
});

app.get("/error", (req, res, next) => {
  throw new customError("DB Connection Error", 403);
});

app.use((req, res, next) => {
  next(new customError(`Page not found ${req.originalUrl}`, 404));
});

app.use((err, req, res, next) => {
  res.status(err.statusCode || 500).json({
    status: "failed",
    message: err.message || "Internal Server Error",
  });
});

app.listen(3000, () => console.log("🚀 Server running on port 3000"));
