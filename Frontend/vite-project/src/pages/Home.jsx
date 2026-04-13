import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export function HomePage(){
    const { token } = useAuth();
    const navigate = useNavigate();

    return(
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-center px-4">

        <h1 className="text-4xl font-bold mb-4 text-blue-600">
            Smart Wallet 💰
        </h1>

        <p className="text-gray-600 mb-6">
            Manage your money بسهولة و أمان
        </p>

        <div className="flex gap-4 mb-10">

            {!token ? (
            <button
                onClick={() => navigate("/login")}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
            >
                Login
            </button>
            ) : (
            <button
                onClick={() => navigate("/dashboard")}
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
            >
                Go to Dashboard
            </button>
            )}

        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl">

            <div className="bg-white p-4 rounded-xl shadow">
            🔐 Secure System
            </div>

            <div className="bg-white p-4 rounded-xl shadow">
            💸 Easy Transfers
            </div>

            <div className="bg-white p-4 rounded-xl shadow">
            📊 Track Transactions
            </div>

        </div>

        </div>
    )
}