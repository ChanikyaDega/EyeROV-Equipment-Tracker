
function StatusBadge({ status }) {
    const statusClass = {
        "Available": "status-available",
        "In Use": "status-in-use",
        "Maintenance": "status-maintenance"
    };

    return (
        <span className={`status-badge ${statusClass[status] || ""}`}>
            {status}
        </span>
    );
}

export default StatusBadge;
