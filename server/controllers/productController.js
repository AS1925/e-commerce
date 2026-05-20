const Product = require("../models/Product");
const { store, isUsingMongo } = require("../data/localStore");

const mergeWithSampleProducts = (products) => {
  const existingTitles = new Set(products.map((product) => product.title));
  const missingSamples = store.products.filter((product) => !existingTitles.has(product.title));
  return [...products, ...missingSamples];
};

// @desc Create Product
// @route POST /api/products
const createProduct = async (req, res) => {
  try {
    if (!isUsingMongo()) {
      const product = {
        _id: `product-${Date.now()}`,
        ...req.body
      };

      store.products.unshift(product);
      return res.status(201).json({
        message: "Product added successfully",
        product
      });
    }

    const product = await Product.create(req.body);

    res.status(201).json({
  message: "Product added successfully",
  product
});

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get All Products
// @route GET /api/products
const getProducts = async (req, res) => {
  try {
    if (!isUsingMongo()) {
      return res.json(store.products);
    }

    const products = await Product.find();

    res.json(mergeWithSampleProducts(products));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get Single Product
// @route GET /api/products/:id
const getProductById = async (req, res) => {
  try {
    const sampleProduct = store.products.find((item) => item._id === req.params.id);

    if (sampleProduct) {
      return res.json(sampleProduct);
    }

    if (!isUsingMongo()) {
      return res.status(404).json({ message: "Product not found" });
    }

    const product = await Product.findById(req.params.id);

    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: "Product not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Update Product
// @route PUT /api/products/:id
const updateProduct = async (req, res) => {
  try {
    if (!isUsingMongo()) {
      const product = store.products.find((item) => item._id === req.params.id);

      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }

      Object.assign(product, {
        title: req.body.title || product.title,
        description: req.body.description || product.description,
        price: req.body.price || product.price,
        image: req.body.image || product.image,
        discountPercent: req.body.discountPercent ?? product.discountPercent,
        category: req.body.category || product.category,
        stock: req.body.stock ?? product.stock
      });

      return res.json(product);
    }

    const product = await Product.findById(req.params.id);

    if (product) {
      product.title = req.body.title || product.title;
      product.description =
        req.body.description || product.description;
      product.price = req.body.price || product.price;
      product.image = req.body.image || product.image;
      product.discountPercent = req.body.discountPercent || product.discountPercent;
      product.category = req.body.category || product.category;
      product.stock = req.body.stock || product.stock;

      const updatedProduct = await product.save();

      res.json(updatedProduct);
    } else {
      res.status(404).json({ message: "Product not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Delete Product
// @route DELETE /api/products/:id
const deleteProduct = async (req, res) => {
  try {
    if (!isUsingMongo()) {
      const productIndex = store.products.findIndex((item) => item._id === req.params.id);

      if (productIndex === -1) {
        return res.status(404).json({ message: "Product not found" });
      }

      store.products.splice(productIndex, 1);
      return res.json({ message: "Product deleted" });
    }

    const product = await Product.findById(req.params.id);

    if (product) {
      await product.deleteOne();

      res.json({ message: "Product deleted" });
    } else {
      res.status(404).json({ message: "Product not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
};
