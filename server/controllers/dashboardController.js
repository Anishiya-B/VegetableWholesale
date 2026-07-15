const Order = require("../models/Order");
const Vegetable = require("../models/Vegetable");

const getDashboard = async (req, res) => {
  try {
    const totalOrders = await Order.countDocuments();

    const deliveredOrders = await Order.countDocuments({
      orderStatus: "Delivered",
    });

    const pendingOrders = await Order.countDocuments({
      orderStatus: "Pending",
    });

    const vegetables = await Vegetable.find();

    const totalProducts = vegetables.length;

    const lowStock = vegetables.filter(
      (v) => v.stock < 20
    ).length;

    const revenue = await Order.aggregate([
      {
        $match: {
          paymentStatus: "Paid",
        },
      },
      {
        $group: {
          _id: null,
          total: {
            $sum: "$totalAmount",
          },
        },
      },
    ]);

    res.json({
      success: true,
      dashboard: {
        totalOrders,
        deliveredOrders,
        pendingOrders,
        totalProducts,
        lowStock,
        revenue:
          revenue.length > 0
            ? revenue[0].total
            : 0,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getDashboard,
};