const DeliveryArea = require("../models/DeliveryArea");

// Get all delivery areas
const getAreas = async (req, res) => {
  const areas = await DeliveryArea.find().sort({ area: 1 });

  res.json({
    success: true,
    areas,
  });
};

// Add new delivery area
const addArea = async (req, res) => {
  const area = await DeliveryArea.create(req.body);

  res.status(201).json({
    success: true,
    area,
  });
};

module.exports = {
  getAreas,
  addArea,
};