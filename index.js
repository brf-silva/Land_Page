//logica back-end
const express = require("express");
const exphbs = require("express-handlebars");
const router = require("./routes/routeLand");
const conn = require("./db/conn");

const Product = require("./models/product");

const app = express();

app.use(express.urlencoded({extended: true}));
app.use(express.json());

app.engine("handlebars", exphbs.engine());
app.set("view engine", "handlebars");

app.use(express.static("public"));

app.use("/", router);

conn
  .sync()
  .then(() => {
    app.listen(3000);
  })
  .catch((err) => {
    console.log(err);
  });
