import { useEffect, useState } from "react";
import { getWallet } from "../services/walletService";
import { useAuth } from "../context/AuthContext";
import { useLocation, useNavigate } from "react-router-dom";


function Dashboard(){
    const [wallet, setWallet] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const {logoutUser} = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    const [refresh, setRefresh] = useState();

    useEffect(() => {
        const fetchWallet = async () =>{
        try{
            setLoading(true);
            setError("");

            const data = await getWallet();

            console.log("Wallet:", data);

            setWallet(data);
            localStorage.setItem("walletId", data.id);
        }
        catch(error){
            setError(error.message || "Failed To Load Wallet");
        }finally{
            setLoading(false);
        }
    }

    fetchWallet();
    },[refresh]);

    useEffect(() => {
        if(location.state?.refresh){
            setRefresh(prev => !prev);
        }
    },[location.state]);
    
    if(loading){
        return <p className="text-center mt-10">Loading...</p>;
    }

    if(error){
        return <p className="text-red-500 text-center mt-10">{error}</p>;
    }

        return(
        <div className="max-w-3xl mx-auto mt-10">

            <h1 className="text-2xl font-bold text-center mb-6">
            Dashboard
            </h1>

            {wallet && (
            <div className="bg-white shadow-lg rounded-2xl p-6 text-center">

                <p className="text-gray-500 mb-2">
                Your Balance
                </p>

                <p className="text-4xl font-bold text-blue-600">
                ${wallet.balance}
                </p>

                <div className="mt-6 flex justify-center gap-4">

                <button
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                    onClick={() => navigate("/transfer")}
                >
                    Transfer
                </button>

                <button
                    className="bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300 transition"
                    onClick={() => navigate("/transactions")}
                >
                    Transactions
                </button>

                </div>

            </div>
            )}



        </div>
);
}

export default Dashboard;