const Product = require("../models/Product");

const createProduct = async (req, res) => {
  const { name, description, price, stock } = req.body;

  if (!name || price === undefined) {
    return res.status(400).json({
      message: "Nombre y precio son obligatorios.",
    });
  }

  const product = await Product.create({
    name,
    description,
    price,
    stock,
    owner: req.user._id,
  });

  return res.status(201).json({
    message: "Producto creado correctamente.",
    product,
  });
};

const getProducts = async (req, res) => {
  const products = await Product.find({ owner: req.user._id }).sort({
    createdAt: -1,
  });

  return res.status(200).json({ products });
};

const getProductById = async (req, res) => {
  const product = await Product.findOne({
    _id: req.params.id,
    owner: req.user._id,
  });

  if (!product) {
    return res.status(404).json({
      message: "Producto no encontrado.",
    });
  }

  return res.status(200).json({ product });
};

const updateProduct = async (req, res) => {
  const product = await Product.findOneAndUpdate(
    {
      _id: req.params.id,
      owner: req.user._id,
    },
    req.body,
    {
      new: true,
      runValidators: true,
    }
  );

  if (!product) {
    return res.status(404).json({
      message: "Producto no encontrado.",
    });
  }

  return res.status(200).json({
    message: "Producto actualizado correctamente.",
    product,
  });
};

const deleteProduct = async (req, res) => {
  const product = await Product.findOneAndDelete({
    _id: req.params.id,
    owner: req.user._id,
  });

  if (!product) {
    return res.status(404).json({
      message: "Producto no encontrado.",
    });
  }

  return res.status(200).json({
    message: "Producto eliminado correctamente.",
  });
};

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
