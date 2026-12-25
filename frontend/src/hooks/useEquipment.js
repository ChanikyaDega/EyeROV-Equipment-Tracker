
import { useCallback, useEffect, useState } from "react";

import {
    getAllEquipment,
    addEquipment,
    editEquipment,
    changeEquipmentStatus,
    removeEquipment
} from "../services/equipmentApi";

import { socket } from "../services/socket";

export default function useEquipment() {
    const [equipment, setEquipment] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch equipment from backend
    const fetchEquipment = useCallback(async () => {
        try {
            setError("");

            const data = await getAllEquipment();

            setEquipment(data);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load equipment"
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        let isMounted = true;

        const loadInitialEquipment = async () => {
            try {
                const data = await getAllEquipment();
                if (isMounted) {
                    setError("");
                    setEquipment(data);
                }
            } catch (err) {
                if (isMounted) {
                    setError(
                        err.response?.data?.message ||
                        "Unable to load equipment"
                    );
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        loadInitialEquipment();

        // Listen for status changes
        const handleStatusChange = (updatedEquipment) => {
            if (!updatedEquipment || updatedEquipment.id == null) {
                return;
            }

            setEquipment((previousEquipment) =>
                previousEquipment.map((item) =>
                    Number(item.id) === Number(updatedEquipment.id)
                        ? updatedEquipment
                        : item
                )
            );
        };

        // Refresh data when socket reconnects after a drop
        const handleReconnect = () => {
            fetchEquipment();
        };

        const handleConnectError = (err) => {
            console.error("Socket.IO connection error:", err.message);
        };

        // Prevent duplicate listeners before registering
        socket.off("equipment:statusChanged", handleStatusChange);
        socket.off("connect_error", handleConnectError);
        socket.io.off("reconnect", handleReconnect);

        socket.on("equipment:statusChanged", handleStatusChange);
        socket.on("connect_error", handleConnectError);
        socket.io.on("reconnect", handleReconnect);

        if (!socket.connected) {
            socket.connect();
        }

        return () => {
            isMounted = false;
            socket.off("equipment:statusChanged", handleStatusChange);
            socket.off("connect_error", handleConnectError);
            socket.io.off("reconnect", handleReconnect);
            socket.disconnect();
        };
    }, [fetchEquipment]);

    // Add equipment
    const addNewEquipment = async (data) => {
        const newItem = await addEquipment(data);

        setEquipment((previous) => [
            newItem,
            ...previous
        ]);
    };

    // Edit equipment
    const updateEquipment = async (id, data) => {
        const updatedItem = await editEquipment(id, data);

        setEquipment((previous) =>
            previous.map((item) =>
                item.id === id ? updatedItem : item
            )
        );
    };

    // Change status
    const updateStatus = async (id, status) => {
        const updatedItem = await changeEquipmentStatus(id, status);

        setEquipment((previous) =>
            previous.map((item) =>
                Number(item.id) === Number(id) ? updatedItem : item
            )
        );
    };

    // Delete equipment
    const deleteEquipment = async (id) => {
        await removeEquipment(id);

        setEquipment((previous) =>
            previous.filter((item) => item.id !== id)
        );
    };

    return {
        equipment,
        loading,
        error,
        addNewEquipment,
        updateEquipment,
        updateStatus,
        deleteEquipment,
        refreshEquipment: fetchEquipment
    };
}
