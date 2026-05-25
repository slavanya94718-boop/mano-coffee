const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const orderRoutes = require(
  "./routes/orderRoutes"
);

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use(
  "/api/orders",
  orderRoutes
);

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log(
      "MongoDB Connected Successfully"
    );
  })
  .catch((error) => {
    console.log(error);
  });

// Server
const PORT = 5000;

app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});