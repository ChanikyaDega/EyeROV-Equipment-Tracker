
import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

import {
    loginUser,
    getCurrentUser
} from "./services/AuthApi";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(
        sessionStorage.getItem("token")
    );
    const [loading, setLoading] = useState(() =>
        Boolean(sessionStorage.getItem("token"))
    );

    useEffect(() => {
        const storedToken = sessionStorage.getItem("token");
        if (!storedToken) {
            return;
        }

        let isMounted = true;

        const restoreSession = async () => {
            try {
                const response = await getCurrentUser(storedToken);
                if (isMounted) {
                    setUser(response.user);
                }
            } catch {
                sessionStorage.removeItem("token");
                if (isMounted) {
                    setToken(null);
                    setUser(null);
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        restoreSession();

        return () => {
            isMounted = false;
        };
    }, []);

    const login = async (credentials) => {
        const response = await loginUser(credentials);

        sessionStorage.setItem("token", response.token);
        setToken(response.token);
        setUser(response.user);

        return response;
    };

    const logout = () => {
        sessionStorage.removeItem("token");
        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                loading,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};
