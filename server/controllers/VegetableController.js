const Vegetable = require("../models/Vegetable");

// Add Vegetable
const addVegetable = async (req, res) => {
  try {
    const vegetable = await Vegetable.create(req.body);

    res.status(201).json({
      success: true,
      message: "Vegetable Added Successfully",
      vegetable,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Vegetables
const getVegetables = async (req, res) => {
  try {
    const vegetables = await Vegetable.find().sort({
      createdAt: -1,
    });

    res.json({
      success: true,
      vegetables,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Vegetable
const deleteVegetable = async (req, res) => {
  try {
    const vegetable = await Vegetable.findByIdAndDelete(req.params.id);

    if (!vegetable) {
      return res.status(404).json({
        success: false,
        message: "Vegetable not found",
      });
    }

    res.json({
      success: true,
      message: "Vegetable Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Vegetable
const updateVegetable = async (req, res) => {
  try {
    const vegetable = await Vegetable.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    if (!vegetable) {
      return res.status(404).json({
        success: false,
        message: "Vegetable not found",
      });
    }

    res.json({
      success: true,
      message: "Vegetable Updated Successfully",
      vegetable,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  addVegetable,
  getVegetables,
  deleteVegetable,
  updateVegetable,
};