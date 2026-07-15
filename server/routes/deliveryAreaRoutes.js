const express = require("express");

const router = express.Router();

const {
  getAreas,
  addArea,
} = require("../controllers/deliveryAreaController");

router.get("/", getAreas);
router.post("/", addArea);

module.exports = router;