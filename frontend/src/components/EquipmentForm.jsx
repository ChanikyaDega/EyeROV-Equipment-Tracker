
import { useState } from "react";
import { X } from "lucide-react";

function EquipmentForm({
    selectedEquipment,
    onSubmit,
    onClose
}) {
    const [formData, setFormData] = useState(() =>
        selectedEquipment
            ? {
                name: selectedEquipment.name,
                type: selectedEquipment.type,
                status: selectedEquipment.status
            }
            : {
                name: "",
                type: "",
                status: "Available"
            }
    );

    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");

        try {
            setSaving(true);
            await onSubmit(formData);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to save equipment"
            );
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal">
                <div className="modal-header">
                    <div>
                        <h2>
                            {selectedEquipment
                                ? "Edit Equipment"
                                : "Add Equipment"}
                        </h2>

                        <p>Enter the equipment details below.</p>
                    </div>

                    <button
                        type="button"
                        className="icon-button"
                        onClick={onClose}
                    >
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <label>Equipment Name</label>

                    <input
                        type="text"
                        name="name"
                        placeholder="Enter equipment name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        maxLength={150}
                    />

                    <label>Equipment Type</label>

                    <input
                        type="text"
                        name="type"
                        placeholder="Enter equipment type"
                        value={formData.type}
                        onChange={handleChange}
                        required
                        maxLength={100}
                    />

                    <label>Status</label>

                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                    >
                        <option value="Available">Available</option>
                        <option value="In Use">In Use</option>
                        <option value="Maintenance">Maintenance</option>
                    </select>

                    {error && (
                        <p className="error-message">{error}</p>
                    )}

                    <div className="form-actions">
                        <button
                            type="button"
                            className="secondary-button"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="primary-button"
                            disabled={saving}
                        >
                            {saving
                                ? "Saving..."
                                : selectedEquipment
                                    ? "Update Equipment"
                                    : "Add Equipment"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default EquipmentForm;
