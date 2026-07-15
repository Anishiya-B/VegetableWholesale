const mongoose = require("mongoose");

const deliveryAreaSchema = new mongoose.Schema(
  {
    area: {
      type: String,
      required: true,
      unique: true,
    },

    pincode: {
      type: String,
      required: true,
    },

    deliveryCharge: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "DeliveryArea",
  deliveryAreaSchema
);