const { randomUUID } = require("node:crypto");

// In-memory storage: data resets when the server restarts
const products = [];

const findAll = () => products;

const findById = (id) => products.find((product) => product.id === id);

const create = (data) => {
  const product = { id: randomUUID(), ...data };
  products.push(product);
  return product;
};

const update = (id, data) => {
  const product = findById(id);
  if (!product) return null;
  Object.assign(product, data);
  return product;
};

const remove = (id) => {
  const index = products.findIndex((product) => product.id === id);
  if (index === -1) return false;
  products.splice(index, 1);
  return true;
};

module.exports = { findAll, findById, create, update, remove };