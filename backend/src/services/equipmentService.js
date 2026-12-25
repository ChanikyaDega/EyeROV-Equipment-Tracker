const { pool } = require("../config/database");

// Get all equipment
async function getAllEquipment() {
    const [rows] = await pool.query(
        "SELECT * FROM equipment ORDER BY created_at DESC"
    );

    return rows;
}

// Get equipment by ID
async function getEquipmentById(id) {
    const [rows] = await pool.query(
        "SELECT * FROM equipment WHERE id = ?",
        [id]
    );

    return rows[0];
}

// Add equipment
async function createEquipment(equipment) {
    const { name, type, status } = equipment;

    const [result] = await pool.query(
        `INSERT INTO equipment (name, type, status)
         VALUES (?, ?, ?)`,
        [name, type, status || "Available"]
    );

    return getEquipmentById(result.insertId);
}

// Update equipment details
async function updateEquipment(id, equipment) {
    const { name, type, status } = equipment;

    const [result] = await pool.query(
        `UPDATE equipment
         SET name = ?, type = ?, status = ?
         WHERE id = ?`,
        [name, type, status, id]
    );

    if (result.affectedRows === 0) {
        return null;
    }

    return getEquipmentById(id);
}

// Update only equipment status
async function updateEquipmentStatus(id, status) {
    const [result] = await pool.query(
        "UPDATE equipment SET status = ? WHERE id = ?",
        [status, id]
    );

    if (result.affectedRows === 0) {
        return null;
    }

    return getEquipmentById(id);
}

// Delete equipment
async function deleteEquipment(id) {
    const [result] = await pool.query(
        "DELETE FROM equipment WHERE id = ?",
        [id]
    );

    return result.affectedRows > 0;
}

module.exports = {
    getAllEquipment,
    getEquipmentById,
    createEquipment,
    updateEquipment,
    updateEquipmentStatus,
    deleteEquipment
};
