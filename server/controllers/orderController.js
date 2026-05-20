const Order = require("../models/Order");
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

const shouldUseLocalOrders = (req, orderItems = []) => (
  !isUsingMongo() ||
  req.user?.isLocal ||
  !isObjectId(req.user?._id) ||
  orderItems.some((item) => !isObjectId(item.product))
);

const populateLocalOrder = async (order) => ({
  ...order,
  user: store.users.find((user) => user._id === order.user) || order.user,
  orderItems: (await Promise.all(order.orderItems.map(async (item) => ({
    ...item,
    product: await getProductById(item.product)
  })))).filter((item) => item.product)
});

// @desc Place Order
// @route POST /api/orders
const placeOrder = async (req, res) => {
  try {
    const { orderItems } = req.body;

    if (!orderItems || !Array.isArray(orderItems) || orderItems.length === 0) {
      return res.status(400).json({ message: "No order items provided" });
    }

    let computedItems = [];
    let total = 0;

    for (const item of orderItems) {
      const product = await getProductById(item.product);
      if (!product) {
        return res.status(404).json({ message: `Product not found: ${item.product}` });
      }

      const qty = item.quantity || 1;
      const price = product.price;
      const discount = product.discountPercent || 0;
      const discountedPrice = +(price * (1 - discount / 100)).toFixed(2);

      total += discountedPrice * qty;

      computedItems.push({
        product: product._id,
        quantity: qty,
        price,
        discountPercent: discount
      });
    }

    if (shouldUseLocalOrders(req, orderItems)) {
      const order = {
        _id: `order-${Date.now()}`,
        user: req.user._id,
        orderItems: computedItems.map((item) => ({
          ...item,
          product: String(item.product)
        })),
        totalAmount: +total.toFixed(2),
        status: "Pending",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      store.orders.unshift(order);
      return res.status(201).json({
        message: "Order placed successfully",
        order: await populateLocalOrder(order)
      });
    }

    const order = await Order.create({
      user: req.user._id,
      orderItems: computedItems,
      totalAmount: +total.toFixed(2)
    });

    res.status(201).json({ message: "Order placed successfully", order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// @desc Get Logged-in User Orders
// @route GET /api/orders/myorders
const getMyOrders = async (req, res) => {
  try {
    if (!isUsingMongo() || req.user?.isLocal || !isObjectId(req.user?._id)) {
      const orders = await Promise.all(
        store.orders
          .filter((order) => order.user === req.user._id)
          .map(populateLocalOrder)
      );

      return res.json(orders);
    }

    const orders = await Order.find({
      user: req.user._id
    }).populate("orderItems.product");

    res.json(orders);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// @desc Admin Get All Orders
// @route GET /api/orders
const getAllOrders = async (req, res) => {
  try {
    const localOrders = await Promise.all(store.orders.map(populateLocalOrder));

    if (!isUsingMongo()) {
      return res.json(localOrders);
    }

    const orders = await Order.find()
      .populate("user", "name email")
      .populate("orderItems.product");

    res.json([...localOrders, ...orders]);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// @desc Update Order Status
// @route PUT /api/orders/:id
const updateOrderStatus = async (req, res) => {
  try {
    const localOrder = store.orders.find((order) => order._id === req.params.id);

    if (localOrder) {
      localOrder.status = req.body.status || localOrder.status;
      localOrder.updatedAt = new Date().toISOString();
      return res.json(await populateLocalOrder(localOrder));
    }

    if (!isUsingMongo() || !isObjectId(req.params.id)) {
      return res.status(404).json({
        message: "Order not found"
      });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status || "Pending" },
      { new: true, runValidators: false }
    )
      .populate("user", "name email")
      .populate("orderItems.product");

    if (order) {
      res.json(order);

    } else {

      res.status(404).json({
        message: "Order not found"
      });

    }

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};

module.exports = {
  placeOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus
};
