import api from "../api/axios";



export const getWallet = async () => {
    const response = await api.get(`/wallets/me`);

    return response.data.data;
}