
import axios from "axios";

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api"
});

// Automatically attach JWT to every equipment API request
API.interceptors.request.use(
    (config) => {
        const token = sessionStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// Get all equipment
export const getAllEquipment = async () => {
    const response = await API.get("/equipment");
    return response.data.data;
};

// Add equipment
export const addEquipment = async (equipment) => {
    const response = await API.post("/equipment", equipment);
    return response.data.data;
};

// Update equipment
export const editEquipment = async (id, equipment) => {
    const response = await API.put(`/equipment/${id}`, equipment);
    return response.data.data;
};

// Change equipment status
export const changeEquipmentStatus = async (id, status) => {
    const response = await API.patch(`/equipment/${id}/status`, {
        status
    });

    return response.data.data;
};

// Delete equipment
export const removeEquipment = async (id) => {
    const response = await API.delete(`/equipment/${id}`);
    return response.data;
};
