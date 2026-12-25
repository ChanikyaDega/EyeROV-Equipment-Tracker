
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

const authApi = axios.create({
    baseURL: API_URL,
    headers: {
        "Content-Type": "application/json"
    }
});

// Login API
export const loginUser = async (credentials) => {
    const response = await authApi.post(
        "/auth/login",
        credentials
    );

    return response.data;
};

// Get current logged-in user
export const getCurrentUser = async (token) => {
    const response = await authApi.get("/auth/me", {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
};

// Admin creates a user
export const registerUser = async (userData, token) => {
    const response = await authApi.post(
        "/auth/register",
        userData,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};
