
const equipmentService = require("../services/equipmentService");

const VALID_STATUSES = [
    "Available",
    "In Use",
    "Maintenance"
];

// GET all equipment
async function getAllEquipment(req, res) {
    try {
        const equipment = await equipmentService.getAllEquipment();

        res.status(200).json({
            success: true,
            count: equipment.length,
            data: equipment
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

// GET equipment by ID
async function getEquipmentById(req, res) {
    try {
        const equipment = await equipmentService.getEquipmentById(
            req.params.id
        );

        if (!equipment) {
            return res.status(404).json({
                success: false,
                message: "Equipment not found"
            });
        }

        res.status(200).json({
            success: true,
            data: equipment
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

// POST new equipment
async function createEquipment(req, res) {
    try {
        const { name, type, status } = req.body;

        if (!name?.trim() || !type?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Name and type are required"
            });
        }

        if (status && !VALID_STATUSES.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid equipment status"
            });
        }

        const equipment = await equipmentService.createEquipment({
            name: name.trim(),
            type: type.trim(),
            status: status || "Available"
        });

        res.status(201).json({
            success: true,
            message: "Equipment added successfully",
            data: equipment
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

// PUT update equipment
async function updateEquipment(req, res) {
    try {
        const { name, type, status } = req.body;

        if (!name?.trim() || !type?.trim() || !status) {
            return res.status(400).json({
                success: false,
                message: "Name, type and status are required"
            });
        }

        if (!VALID_STATUSES.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid equipment status"
            });
        }

        const equipment = await equipmentService.updateEquipment(
            req.params.id,
            {
                name: name.trim(),
                type: type.trim(),
                status
            }
        );

        if (!equipment) {
            return res.status(404).json({
                success: false,
                message: "Equipment not found"
            });
        }

        // Broadcast updated equipment status/details after MySQL update succeeds
        const io = req.app.get("io");
        if (io) {
            io.emit("equipment:statusChanged", equipment);
        }

        res.status(200).json({
            success: true,
            message: "Equipment updated successfully",
            data: equipment
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

// PATCH update equipment status
async function updateEquipmentStatus(req, res) {
    try {
        const { status } = req.body;

        if (!VALID_STATUSES.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid equipment status"
            });
        }

        const equipment = await equipmentService.updateEquipmentStatus(
            req.params.id,
            status
        );

        if (!equipment) {
            return res.status(404).json({
                success: false,
                message: "Equipment not found"
            });
        }

        // Broadcast only after MySQL update succeeds
        const io = req.app.get("io");
        if (io) {
            io.emit("equipment:statusChanged", equipment);
        }

        res.status(200).json({
            success: true,
            message: "Equipment status updated successfully",
            data: equipment
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

// DELETE equipment
async function deleteEquipment(req, res) {
    try {
        const deleted = await equipmentService.deleteEquipment(
            req.params.id
        );

        if (!deleted) {
            return res.status(404).json({
                success: false,
                message: "Equipment not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Equipment deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

module.exports = {
    getAllEquipment,
    getEquipmentById,
    createEquipment,
    updateEquipment,
    updateEquipmentStatus,
    deleteEquipment
};
