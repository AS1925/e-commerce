const Cart = require("../models/Cart");
const Product = require("../models/Product");
const mongoose = require("mongoose");
const { store, isUsingMongo } = require("../data/localStore");

const isObjectId = (value) => mongoose.Types.ObjectId.isValid(String(value));

const getProductById = async (id) => {
  const sampleProduct = store.products.find((product) => product._id === id);

  if (sampleProduct) {
    return sampleProduct;
  }

  if (isUsingMongo() && isObjectId(id)) {
    return Product.findById(id);
  }

  return null;
};

const shouldUseLocalCart = (req, productId) => (
  !isUsingMongo() ||
  req.user?.isLocal ||
  !isObjectId(req.user?._id) ||
  !isObjectId(productId)
);

const populateCartItem = async (cartItem) => ({
  ...cartItem,
  product: await getProductById(cartItem.product)
});


// @desc Add product to cart
// @route POST /api/cart
const addToCart = async (req, res) => {
  try {
    const { product, quantity } = req.body;

    if (shouldUseLocalCart(req, product)) {
      const selectedProduct = await getProductById(product);

      if (!selectedProduct) {
        return res.status(404).json({ message: "Product not found" });
      }

      const cartItem = {
        _id: `cart-${Date.now()}`,
        user: req.user._id,
        product,
        quantity
      };

      store.carts.push(cartItem);
      return res.status(201).json({
        message: "Product added to cart",
        cartItem: await populateCartItem(cartItem)
      });
    }

    const cartItem = await Cart.create({
      user: req.user._id,
      product,
      quantity
    });

    res.status(201).json({
      message: "Product added to cart",
      cartItem
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// @desc Get logged-in user's cart
// @route GET /api/cart
const getCart = async (req, res) => {
  try {
    if (!isUsingMongo() || req.user?.isLocal || !isObjectId(req.user?._id)) {
      const cart = (await Promise.all(
        store.carts
          .filter((item) => item.user === req.user._id)
          .map(populateCartItem)
      )).filter((item) => item.product);

      return res.json(cart);
    }

    const cart = await Cart.find({
      user: req.user._id
    }).populate("product");

    res.json(cart);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// @desc Update cart quantity
// @route PUT /api/cart/:id
const updateCart = async (req, res) => {
  try {
    if (!isUsingMongo() || req.user?.isLocal || !isObjectId(req.user?._id)) {
      const cartItem = store.carts.find((item) => item._id === req.params.id && item.user === req.user._id);

      if (!cartItem) {
        return res.status(404).json({
          message: "Cart item not found"
        });
      }

      cartItem.quantity = req.body.quantity || cartItem.quantity;
      return res.json(await populateCartItem(cartItem));
    }

    const cartItem = await Cart.findById(req.params.id);

    if (cartItem) {
      cartItem.quantity = req.body.quantity || cartItem.quantity;

      const updatedCart = await cartItem.save();

      res.json(updatedCart);
    } else {
      res.status(404).json({
        message: "Cart item not found"
      });
    }
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// @desc Remove item from cart
// @route DELETE /api/cart/:id
const removeCartItem = async (req, res) => {
  try {
    if (!isUsingMongo() || req.user?.isLocal || !isObjectId(req.user?._id)) {
      const cartItemIndex = store.carts.findIndex((item) => item._id === req.params.id && item.user === req.user._id);

      if (cartItemIndex === -1) {
        return res.status(404).json({
          message: "Cart item not found"
        });
      }

      store.carts.splice(cartItemIndex, 1);
      return res.json({
        message: "Item removed from cart"
      });
    }

    const cartItem = await Cart.findById(req.params.id);

    if (cartItem) {
      await cartItem.deleteOne();

      res.json({
        message: "Item removed from cart"
      });
    } else {
      res.status(404).json({
        message: "Cart item not found"
      });
    }
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  addToCart,
  getCart,
  updateCart,
  removeCartItem
};
