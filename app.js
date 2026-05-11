const express = require("express");
const bookRouter = require("./routes/bookRoutes.js");
const app = express();

app.set("query parser", "extended");
app.use(express.json());
app.use("/api/v1/books", bookRouter);

module.exports = app;
