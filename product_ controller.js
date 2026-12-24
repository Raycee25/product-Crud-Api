const store = require("../data/productStore");

const productNotFound = (res) =>
  res.status(404).json({ error: "Product not found" });

const createProduct = (req, res) => {
  res.status(201).json(store.create(req.product));
};

const getAllProducts = (req, res) => {
  res.json(store.findAll());
};

const getProductById = (req, res) => {
  const product = store.findById(req.params.id);
  if (!product) return productNotFound(res);
  res.json(product);
};

const updateProduct = (req, res) => {
  const product = store.update(req.params.id, req.product);
  if (!product) return productNotFound(res);
  res.json(product);
};

const deleteProduct = (req, res) => {
  if (!store.remove(req.params.id)) return productNotFound(res);
  res.status(204).end();
};

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};