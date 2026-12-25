
const express = require("express");

const router = express.Router();

const equipmentController = require("../controllers/equipmentController");
const authMiddleware = require("../middleware/authMiddleware");

// All equipment endpoints require authentication
router.use(authMiddleware);

// Get all equipment
router.get("/", equipmentController.getAllEquipment);

// Get equipment by ID
router.get("/:id", equipmentController.getEquipmentById);

// Add equipment
router.post("/", equipmentController.createEquipment);

// Update equipment
router.put("/:id", equipmentController.updateEquipment);

// Change equipment status
router.patch(
    "/:id/status",
    equipmentController.updateEquipmentStatus
);

// Delete equipment
router.delete("/:id", equipmentController.deleteEquipment);

module.exports = router;
