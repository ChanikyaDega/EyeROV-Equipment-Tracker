
const { pool } = require("../config/database");
const bcrypt = require("bcrypt");

const SALT_ROUNDS = 12;

// Create a normal user account
const createUser = async ({ name, email, password, role = "USER" }) => {
    const normalizedEmail = email.trim().toLowerCase();

    const [existingUsers] = await pool.execute(
        "SELECT id FROM users WHERE email = ?",
        [normalizedEmail]
    );

    if (existingUsers.length > 0) {
        throw new Error("Email already registered");
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

    const [result] = await pool.execute(
        `INSERT INTO users (name, email, password_hash, role)
         VALUES (?, ?, ?, ?)`,
        [name.trim(), normalizedEmail, passwordHash, role]
    );

    return {
        id: result.insertId,
        name: name.trim(),
        email: normalizedEmail,
        role
    };
};

// Verify login credentials
const loginUser = async (email, password) => {
    const normalizedEmail = email.trim().toLowerCase();

    const [users] = await pool.execute(
        `SELECT id, name, email, password_hash, role
         FROM users
         WHERE email = ?`,
        [normalizedEmail]
    );

    if (users.length === 0) {
        throw new Error("Invalid email or password");
    }

    const user = users[0];

    const isPasswordValid = await bcrypt.compare(
        password,
        user.password_hash
    );

    if (!isPasswordValid) {
        throw new Error("Invalid email or password");
    }

    return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
    };
};

module.exports = {
    createUser,
    loginUser
};
