const bcrypt = require("bcryptjs");
const products = require("./products");

const makeId = (prefix, index) => `${prefix}-${String(index + 1).padStart(3, "0")}`;

const store = {
  products: products.map((product, index) => ({
    _id: makeId("product", index),
    ...product
  })),
  users: [
    {
      _id: "user-admin",
      name: "Store Admin",
      email: "admin@thiranex.com",
      password: bcrypt.hashSync("Admin@123", 10),
      role: "admin"
    },
    {
      _id: "user-demo",
      name: "Regular User",
      email: "user@thiranex.com",
      password: bcrypt.hashSync("User@123", 10),
      role: "user"
    }
  ],
  carts: [],
  orders: []
};

const isUsingMongo = () => {
  const mongoose = require("mongoose");
  return mongoose.connection.readyState === 1;
};

module.exports = { store, isUsingMongo };
