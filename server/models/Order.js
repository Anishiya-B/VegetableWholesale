const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
    },

    address: {
      type: String,
      required: true,
    },

    area: {
      type: String,
      required: true,
    },

    pincode: {
      type: String,
      required: true,
    },

    products: [
      {
        vegetableId: String,
        name: String,
        price: Number,
        quantity: Number,
      },
    ],

    subtotal: Number,
    deliveryCharge: Number,
    totalAmount: Number,

    paymentMethod: {
      type: String,
      default: "Cash on Delivery",
    },

    paymentStatus: {
      type: String,
      default: "Pending",
    },

    orderStatus: {
      type: String,
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Order", orderSchema);