import { useEffect } from "react";
import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [accessToken, setAccessToken] = useState(null);
    const [isAuthLoading, setIsAuthLoading] = useState(true);

    useEffect(() => {
        const refresh = async () => {
            try {
                const response = await fetch(
                    `${import.meta.env.VITE_API_URL}/refresh`,
                    {
                        method: "POST",
                        credentials: "include",
                    }
                );

                if (response.status === 204) {
                    setUser(null);
                    setAccessToken(null);
                    return;
                }

                if (!response.ok) {
                    setUser(null);
                    setAccessToken(null);
                    return;
                }

                const data = await response.json();
                setUser(data.user);
                setAccessToken(data.access_token);

            } catch (error) {
                console.log(error);
                setUser(null);
                setAccessToken(null);
            }finally {
                setIsAuthLoading(false);
            }
        };

        refresh();
    }, []);

    return (
        <AuthContext.Provider
            value={{
                user,
                setUser,
                accessToken,
                setAccessToken,
                isAuthLoading,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};
