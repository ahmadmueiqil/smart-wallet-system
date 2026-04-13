import { useEffect, useState } from "react";
import { login } from "../services/authService";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";


export function LoginPage(){

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const {loginUser} = useAuth();
    const [loading, setLoading] = useState(false);
    const [toast, setToast] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();


    useEffect(() => {
        if (toast) {
            setTimeout(() => setToast(""), 3000);
        }
    }, [toast]);

    async function handleSubmit(e){
        e.preventDefault();

        setLoading(true);

        try{
            const token = await login(email, password);

            setToast("Login successful ✅");
            navigate("/dashboard");
            loginUser(token);
        }
        catch(error){
            setToast(error.message || "Login Failed");
            setError(error.message || "Login Failed");
        }
        finally{
            setLoading(false);
        }
    
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">

        {/* Card */}
        <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">

            <h2 className="text-2xl font-bold mb-6 text-center">
            Login
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

            <input
                type="email"
                placeholder="Email"
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                type="password"
                placeholder="Password"
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <button
                type="submit"
                disabled={loading || !email || !password}
                className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
            >
                {loading ? "Logging in..." : "Login"}
            </button>

            {error && (
                <p className="text-red-500 text-sm text-center">
                {error}
                </p>
            )}

            </form>
            <p className="text-center text-sm mt-4">
                Don't have an account?{" "}
                <span
                        className="text-blue-600 cursor-pointer"
                        onClick={() => navigate("/register")}
                    >
                        Register
                </span>
            </p>
        </div>



        {/* Toast */}
        {toast && (
            <div className="fixed top-5 right-5 bg-black text-white px-4 py-2 rounded-lg shadow-lg">
            {toast}
            </div>
        )}

        </div>
    );
    
    
}
//{error && <p style={{color: "red"}}>{error}</p>}|| 