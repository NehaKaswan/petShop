const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
const CategoryRoute = require("./Routes/Category");
const DoglistRoute = require("./Routes/Adoption");
const Contact = require("./Routes/Contact")
// Base API Routes
app.use("/api/categories", CategoryRoute);
app.use("/", DoglistRoute);
app.use("/api/contact", Contact)

// MongoDB Connection
mongoose
  .connect("mongodb://localhost:27017/petproject")
  .then(() => {
    console.log("MongoDB connected");
    app.listen(5000, () => {
      console.log("Server running on port 5000");
    });
  })
  .catch((err) => console.log(err));