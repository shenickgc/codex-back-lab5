const mongoose = require("mongoose");

const quoteItemSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
    },
    name: {
      type: String,
      required: [true, "El nombre del concepto es obligatorio."],
      trim: true,
    },
    quantity: {
      type: Number,
      required: [true, "La cantidad es obligatoria."],
      min: [1, "La cantidad minima es 1."],
    },
    unitPrice: {
      type: Number,
      required: [true, "El precio unitario es obligatorio."],
      min: [0, "El precio unitario no puede ser negativo."],
    },
    subtotal: {
      type: Number,
      required: true,
      min: [0, "El subtotal no puede ser negativo."],
    },
  },
  {
    _id: false,
  }
);

const quoteSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: [true, "El nombre del cliente es obligatorio."],
      trim: true,
    },
    customerEmail: {
      type: String,
      trim: true,
      lowercase: true,
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
    status: {
      type: String,
      enum: ["draft", "sent", "approved", "rejected"],
      default: "draft",
    },
    notes: {
      type: String,
      trim: true,
      default: "",
    },
    items: {
      type: [quoteItemSchema],
      validate: {
        validator: (value) => Array.isArray(value) && value.length > 0,
        message: "La cotizacion debe tener al menos un concepto.",
      },
    },
    total: {
      type: Number,
      required: true,
      min: [0, "El total no puede ser negativo."],
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Quote", quoteSchema);
