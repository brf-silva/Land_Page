const Product = require("../models/product");
const {Op} = require("sequelize");

module.exports = class LandControl {
  static home(req, res) {
    res.render("home");
  }

  static async showAll(req, res) {
    const products = await Product.findAll({raw: true});

    res.render("all", {products});
  }

  static async detail(req, res) {
    const id = req.params.id;

    const product = await Product.findOne({where: {id}, raw: true});

    res.render("details", {product});
  }

  static form(req, res) {
    res.render("add");
  }

  static async created(req, res) {
    const {name, image, description} = req.body;
    const product = {name, image, description};

    await Product.create(product);

    res.redirect("all");
  }
};
