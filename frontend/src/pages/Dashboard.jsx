
import { useState } from "react";
import { Plus, Search, RefreshCw } from "lucide-react";

import Navbar from "../components/Navbar";
import StatsCards from "../components/StatsCards";
import EquipmentTable from "../components/EquipmentTable";
import EquipmentForm from "../components/EquipmentForm";

import useEquipment from "../hooks/useEquipment";

function Dashboard() {
    const {
        equipment,
        loading,
        error,
        addNewEquipment,
        updateEquipment,
        updateStatus,
        deleteEquipment,
        refreshEquipment
    } = useEquipment();

    const [showForm, setShowForm] = useState(false);
    const [selectedEquipment, setSelectedEquipment] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [actionError, setActionError] = useState("");

    const openAddForm = () => {
        setSelectedEquipment(null);
        setShowForm(true);
    };

    const openEditForm = (item) => {
        setSelectedEquipment(item);
        setShowForm(true);
    };

    const closeForm = () => {
        setShowForm(false);
        setSelectedEquipment(null);
    };

    const handleFormSubmit = async (data) => {
        if (selectedEquipment) {
            await updateEquipment(selectedEquipment.id, data);
        } else {
            await addNewEquipment(data);
        }

        closeForm();
    };

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this equipment?"
        );

        if (!confirmed) return;

        try {
            setActionError("");
            await deleteEquipment(id);
        } catch (err) {
            setActionError(
                err.response?.data?.message ||
                "Unable to delete equipment"
            );
        }
    };

    const handleStatusChange = async (id, status) => {
        try {
            setActionError("");
            await updateStatus(id, status);
        } catch (err) {
            setActionError(
                err.response?.data?.message ||
                "Unable to update equipment status"
            );
        }
    };

    const filteredEquipment = equipment.filter((item) => {
        const search = searchTerm.toLowerCase();

        return (
            item.name.toLowerCase().includes(search) ||
            item.type.toLowerCase().includes(search) ||
            item.status.toLowerCase().includes(search)
        );
    });

    return (
        <div className="app-container">
            <Navbar />

            <main className="dashboard">
                <section className="page-heading">
                    <div>
                        <p className="eyebrow">EQUIPMENT MANAGEMENT</p>
                        <h1>Dashboard</h1>
                        <p className="page-description">
                            Monitor and manage your equipment inventory.
                        </p>
                    </div>

                    <button
                        className="primary-button"
                        onClick={openAddForm}
                    >
                        <Plus size={18} />
                        Add Equipment
                    </button>
                </section>

                <StatsCards equipment={equipment} />

                <section className="inventory-section">
                    <div className="section-heading">
                        <div>
                            <h2>Equipment Inventory</h2>
                            <p>View and manage all equipment records.</p>
                        </div>

                        <button
                            className="refresh-button"
                            onClick={refreshEquipment}
                            title="Refresh equipment"
                        >
                            <RefreshCw size={17} />
                        </button>
                    </div>

                    <div className="search-container">
                        <Search size={18} />

                        <input
                            type="text"
                            placeholder="Search equipment by name, type or status..."
                            value={searchTerm}
                            onChange={(event) =>
                                setSearchTerm(event.target.value)
                            }
                        />
                    </div>

                    {error && (
                        <p className="error-message">{error}</p>
                    )}

                    {actionError && (
                        <p className="error-message">{actionError}</p>
                    )}

                    {loading ? (
                        <div className="loading-state">
                            Loading equipment...
                        </div>
                    ) : (
                        <EquipmentTable
                            equipment={filteredEquipment}
                            onEdit={openEditForm}
                            onDelete={handleDelete}
                            onStatusChange={handleStatusChange}
                        />
                    )}
                </section>
            </main>

            {showForm && (
                <EquipmentForm
                    selectedEquipment={selectedEquipment}
                    onSubmit={handleFormSubmit}
                    onClose={closeForm}
                />
            )}
        </div>
    );
}

export default Dashboard;
