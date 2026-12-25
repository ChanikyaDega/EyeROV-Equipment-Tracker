
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Waves } from "lucide-react";
import { useAuth } from "../AuthContext";

const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSubmitting(true);

        try {
            await login({ email, password });
            navigate("/", { replace: true });
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Login failed. Please try again."
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="login-container">
            <form onSubmit={handleSubmit} className="login-form">
                <div className="login-brand">
                    <div className="brand-icon">
                        <Waves size={25} />
                    </div>
                    <div>
                        <h2>EyeROV</h2>
                        <span>Equipment Tracker</span>
                    </div>
                </div>

                <div className="login-header">
                    <p className="eyebrow">AUTHENTICATION</p>
                    <h1>Sign In</h1>
                    <p>Sign in to access your equipment dashboard.</p>
                </div>

                {error && <p className="error-message">{error}</p>}

                <label>Email</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                />

                <label>Password</label>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                />

                <button
                    type="submit"
                    className="primary-button"
                    disabled={submitting}
                >
                    {submitting ? "Signing in..." : "Login"}
                </button>
            </form>
        </div>
    );
};

export default Login;
