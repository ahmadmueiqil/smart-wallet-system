import { createContext, useContext, useState } from "react";


const AuthContext = createContext();

export function AuthProvidor({ children }){

    const [token, setToken] = useState(() => {
        return localStorage.getItem("token");
    });


    const loginUser = (newToken) => {
        localStorage.setItem("token", newToken);

        setToken(newToken);
    }

    const logoutUser = () => {
        localStorage.removeItem("token");
        setToken(null);
    }


    return(
        <AuthContext.Provider value={{token, loginUser, logoutUser}}>
            {children}    
        </AuthContext.Provider>
    )

}

    export const useAuth = () => useContext(AuthContext);
