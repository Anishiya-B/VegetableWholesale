const express = require("express");

const router = express.Router();

const {
  createOrder,
  getOrders,
  updateStatus,
  trackOrder,
} = require("../controllers/OrderController");

// Create Order
router.post("/", createOrder);

// Get All Orders
router.get("/", getOrders);

// Track Orders by Phone Number
router.get("/track/:phone", trackOrder);

// Update Order Status
router.put("/:id", updateStatus);

module.exports = router;