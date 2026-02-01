import express from "express"; // initialization
import mongoose from "mongoose";
import Product from "./models/product.model.js";
import productRoute from "./routes/product.route.js";
const app = express(); // brain

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//
app.get("/", (req, res) => {
  res.send("hello from Node API server updated");
});

//routes
app.use("/api/products", productRoute);

//
//
app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
}); // port

// database connection
mongoose
  .connect("mongodb://127.0.0.1:27017/Node-API")
  .then(() => {
    console.log("Connected to database!");
  })
  .catch(() => {
    console.log("Connection failed!");
  });
