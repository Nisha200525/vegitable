const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dbschema = require("./database/db");
const PORT = 7070;

const app = express();
app.use(cors());
app.use(express.json());

// Database Connection
mongoose.connect("mongodb://localhost:27017/vshop")
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((err) => console.error(err));

// Test Route
app.get("/", (req, res) => {
  res.send("Backend is ready 🙂");
});

// Form Submit Route
app.post("/query", async (req, res) => {
  try {
    const { uname, uemail, usubject, umessage } = req.body;
    console.log("Incoming Data:", req.body);

    if (!uname || !uemail || !usubject || !umessage) {
      return res.status(400).json({ Error: "Please fill all fields" });
    }

    const datas = new dbschema({
      uname: uname,
      uemail: uemail,
      usubject: usubject,
      umessage: umessage
    });

    await datas.save();
    return res.status(200).json({ Message: "Data received successfully" });
  } catch (err) {
    console.error("Backend Error", err);
    res.status(500).json({ Error: "Server Error" });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server Running on Port ${PORT}`);
});

