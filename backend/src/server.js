require("dotenv").config();
const express = require("express");
const cors = require("cors");


const app = express();

app.use(cors());
app.use(express.json());

const PORT = 3000;



// Routes
app.get("/", (req, res) => {
  res.send("Backend running successfully");
});

app.get("/about", (req, res) => {
  res.send("Name: YOUR_NAME | Enrollment: YOUR_ENROLLMENT | Section: YOUR_SECTION");
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});