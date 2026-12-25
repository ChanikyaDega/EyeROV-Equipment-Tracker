
require("dotenv").config();

const bcrypt = require("bcrypt");
const { pool } = require("../config/database");

const createAdmin = async () => {
    try {
        const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

        if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
            throw new Error("Admin environment variables are missing");
        }

        if (ADMIN_PASSWORD.length < 12) {
            throw new Error("Use an admin password with at least 12 characters");
        }

        const email = ADMIN_EMAIL.trim().toLowerCase();

        const [existing] = await pool.execute(
            "SELECT id FROM users WHERE email = ?",
            [email]
        );

        if (existing.length > 0) {
            throw new Error("An account with this email already exists");
        }

        const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 12);

        const [result] = await pool.execute(
            `INSERT INTO users (name, email, password_hash, role)
             VALUES (?, ?, ?, 'ADMIN')`,
            [ADMIN_NAME.trim(), email, passwordHash]
        );

        console.log("Admin account created successfully!");
        console.log("Admin ID:", result.insertId);
        console.log("Admin Email:", email);

    } catch (error) {
        console.error("Admin creation failed:", error.message);
        process.exitCode = 1;
    } finally {
        await pool.end();
    }
};

createAdmin();
