const app = require("./app");
const dotenv = require("dotenv");
const mongoose = require("mongoose");

dotenv.config({
  path: "./config.env",
});

const db = process.env.DB.replace("<PASSWORD>", process.env.PASSWORD);
const port = process.env.PORT || 3000;

mongoose.connect(db).then(() => console.log("db connection successful!"));
app.listen(port, () => {
  console.log(`server is listening at port ${port}`);
});
