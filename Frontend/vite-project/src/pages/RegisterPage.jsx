import { useState } from "react";
import { register } from "../services/authService";
import { useNavigate } from "react-router-dom";

export function RegisterPage(){

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [initialBalance, setInitialBalance] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try{
        if(!name || !email || !password || !initialBalance){
        setError("All fields are required");
        setLoading(false);
        return;
        }

        if(initialBalance < 0){
        setError("Balance must be positive");
        setLoading(false);
        return;
        }

        await register(
        name,
        email,
        password,
        Number(initialBalance) || 0
        );

        navigate("/login");

    }catch(err){
        setError("Register failed");
    }finally{
        setLoading(false);
    }
    };

    return(
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg w-full max-w-md">

        <h1 className="text-xl md:text-2xl font-bold mb-6 text-center">
            Create Account
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

            <input
            type="text"
            placeholder="Name"
            className="w-full p-3 border rounded-lg"
            value={name}
            onChange={(e) => setName(e.target.value)}
            />

            <input
            type="email"
            placeholder="Email"
            className="w-full p-3 border rounded-lg"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            />

            <input
            type="password"
            placeholder="Password"
            className="w-full p-3 border rounded-lg"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            />

            <input
            type="number"
            placeholder="Initial Balance"
            className="w-full p-3 border rounded-lg"
            value={initialBalance}
            onChange={(e) => setInitialBalance(e.target.value)}
            />

            <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 transition"
            >
            {loading ? "Creating..." : "Register"}
            </button>

            {error && (
            <p className="text-red-500 text-center text-sm">
                {error}
            </p>
            )}

        </form>
            <p className="text-center text-sm mt-4">
                Already have an account?{" "}
                <span
                    className="text-blue-600 cursor-pointer"
                    onClick={() => navigate("/login")}
                >
                    Login
                </span>
            </p>
        </div>
    </div>
    );
}