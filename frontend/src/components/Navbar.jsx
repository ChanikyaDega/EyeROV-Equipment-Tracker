
import { Activity, Waves, LogOut, User } from "lucide-react";
import { useAuth } from "../AuthContext";
import { useNavigate } from "react-router-dom";

function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login", { replace: true });
    };

    return (
        <header className="navbar">
            <div className="brand">
                <div className="brand-icon">
                    <Waves size={25} />
                </div>

                <div>
                    <h2>EyeROV</h2>
                    <span>Equipment Tracker</span>
                </div>
            </div>

            <div className="connection-status">
                <Activity size={17} />
                <span>Management Dashboard</span>
            </div>

            <div className="navbar-user">
                <User size={18} />

                <div>
                    <strong>{user?.name}</strong>
                    <span>{user?.role}</span>
                </div>

                <button
                    className="logout-button"
                    onClick={handleLogout}
                    title="Logout"
                >
                    <LogOut size={17} />
                    Logout
                </button>
            </div>
        </header>
    );
}

export default Navbar;
