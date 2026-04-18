const Quote = require("../models/Quote");

const normalizeItems = (items = []) =>
  items.map((item) => {
    const quantity = Number(item.quantity);
    const unitPrice = Number(item.unitPrice);

    return {
      product: item.product,
      name: item.name,
      quantity,
      unitPrice,
      subtotal: Number((quantity * unitPrice).toFixed(2)),
    };
  });

const buildQuotePayload = (body, owner) => {
  const items = normalizeItems(body.items);
  const total = Number(
    items.reduce((sum, item) => sum + item.subtotal, 0).toFixed(2)
  );

  return {
    customerName: body.customerName,
    customerEmail: body.customerEmail,
    description: body.description,
    status: body.status,
    notes: body.notes,
    items,
    total,
    owner,
  };
};

const createQuote = async (req, res) => {
  const { customerName, items } = req.body;

  if (!customerName || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({
      message: "Nombre del cliente e items son obligatorios.",
    });
  }

  const quote = await Quote.create(buildQuotePayload(req.body, req.user._id));

  return res.status(201).json({
    message: "Cotizacion creada correctamente.",
    quote,
  });
};

const getQuotes = async (req, res) => {
  const quotes = await Quote.find({ owner: req.user._id }).sort({
    createdAt: -1,
  });

  return res.status(200).json({ quotes });
};

const getQuoteById = async (req, res) => {
  const quote = await Quote.findOne({
    _id: req.params.id,
    owner: req.user._id,
  });

  if (!quote) {
    return res.status(404).json({
      message: "Cotizacion no encontrada.",
    });
  }

  return res.status(200).json({ quote });
};

const updateQuote = async (req, res) => {
  const existingQuote = await Quote.findOne({
    _id: req.params.id,
    owner: req.user._id,
  });

  if (!existingQuote) {
    return res.status(404).json({
      message: "Cotizacion no encontrada.",
    });
  }

  const nextBody = {
    customerName: req.body.customerName ?? existingQuote.customerName,
    customerEmail: req.body.customerEmail ?? existingQuote.customerEmail,
    description: req.body.description ?? existingQuote.description,
    status: req.body.status ?? existingQuote.status,
    notes: req.body.notes ?? existingQuote.notes,
    items: req.body.items ?? existingQuote.items,
  };

  const updatedQuote = await Quote.findOneAndUpdate(
    {
      _id: req.params.id,
      owner: req.user._id,
    },
    buildQuotePayload(nextBody, req.user._id),
    {
      new: true,
      runValidators: true,
    }
  );

  return res.status(200).json({
    message: "Cotizacion actualizada correctamente.",
    quote: updatedQuote,
  });
};

const deleteQuote = async (req, res) => {
  const quote = await Quote.findOneAndDelete({
    _id: req.params.id,
    owner: req.user._id,
  });

  if (!quote) {
    return res.status(404).json({
      message: "Cotizacion no encontrada.",
    });
  }

  return res.status(200).json({
    message: "Cotizacion eliminada correctamente.",
  });
};

module.exports = {
  createQuote,
  getQuotes,
  getQuoteById,
  updateQuote,
  deleteQuote,
};
