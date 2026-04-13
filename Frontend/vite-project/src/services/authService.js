
import api from "../api/axios";


export const login = async (email, password) => {

    try{
    const respons = await api.post("/auth/login",
        {
            email,
            password
        }
    );

    return respons.data;
    }
    catch(err){
        throw err.respons?.data || "Login Failed";
    }
    
};

export const register = async (name, email, password, initialBalance) => {
    const response = await api.post("/users/register",
        {
            name,
            email,
            password,
            initialBalance
        }
    );

    if(!response.data.success){
        throw new Error(response.data.message);
    };

    return response.data;
}
