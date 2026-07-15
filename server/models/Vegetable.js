const mongoose = require("mongoose");

const vegetableSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    tamilName: {
      type: String,
      default: "",
    },

    category: {
      type: String,
      default: "Vegetable",
    },

    price: {
      type: Number,
      required: true,
    },

    stock: {
      type: Number,
      required: true,
    },

    unit: {
      type: String,
      default: "kg",
    },

    image: {
      type: String,
      default: "",
    },

    available: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Vegetable", vegetableSchema);