const {Sequelize} = require("sequelize");

const sequelize = new Sequelize("landpage", "root", "", {
  host: "localhost",
  dialect: "mysql",
});

try {
  sequelize.authenticate();
  console.log("conectado ao banco!");
} catch (err) {
  console.log(err);
}

module.exports = sequelize;
