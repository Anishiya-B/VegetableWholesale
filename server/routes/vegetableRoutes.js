const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");

const {
  addVegetable,
  getVegetables,
  deleteVegetable,
  updateVegetable,
} = require("../controllers/VegetableController");

router.get("/", getVegetables);
router.post("/", addVegetable);
router.put("/:id", updateVegetable);
router.delete("/:id", deleteVegetable);

module.exports = router;