require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const logger = require("./middleware/logger");
const authRoutes = require("./routes/routes/authRoutes");

const app = express();

app.use(express.json());
app.use(logger);
app.use("/auth", authRoutes);

mongoose.connect(process.env.DB_URL)
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

const studentRoutes = require("./routes/routes/studentRoutes");

app.use("/students", studentRoutes);

app.listen(5000,()=>{
    console.log("Server running on port 5000");
});