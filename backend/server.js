const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors");
require("dotenv").config()
const contactRoutes = require("./routes/contactRoutes")
const app = express()
app.use(express.json())

mongoose.connect(process.env.mongoDB_URI)

app.use(cors())
app.use("/api/contacts", contactRoutes)

app.listen(process.env.PORT || 3000);