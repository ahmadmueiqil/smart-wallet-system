import api from "../api/axios";


export const transfer = async (toWalletId, amount) =>{ 
    
    const response = await api.post("/transactions/transfer",
    {
        toWalletId,
        amount,
    }
)

return response.data;
}

export const getAlltransactions = async () => {

    const response = await api.get("/transactions");

    if(!response.data.success){
        throw new Error(response.data.message);
    }

    return response.data.data;
}