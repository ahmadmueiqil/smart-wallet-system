import { useState } from "react";
import { transfer } from "../services/transactionService";
import { Navigate, useNavigate } from "react-router-dom";



export function TransferPage(){

    const [toWalletId, setToWalletId] = useState("");
    const [amount, setAmount] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("")
    const navigate = useNavigate();


    const handelSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setMessage("");
        setError("");

    

        try{
            if (!toWalletId || !amount) {
                setError("Please fill all fields");
                setLoading(false);
                return;
            }

            if (amount <= 0) {
                setError("Amount must be greater than 0");
                setLoading(false);
                return;
            }
            const result = await transfer(toWalletId, amount);

            if(result.success){
                setMessage("Transfer successfule");
                //navigate("/dashboard", {state: {refresh: true}});
                setToWalletId("");
                setAmount("");
            }
            else {
                setMessage("Transfer Failed");
            }
        }
        catch(error){
            setError("Transfer Failed wallet id is not exist");
        }
        finally {
            setLoading(false);
        }
    }


            return (
                <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

                    <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg w-full max-w-md">

                        <h1 className="text-xl md:text-2xl font-bold mb-6 text-center">
                        Transfer Money
                        </h1>

                        <form onSubmit={handelSubmit} className="space-y-4">

                        <input
                            type="number"
                            placeholder="To Wallet ID"
                            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={toWalletId}
                            onChange={(e) => setToWalletId(e.target.value)}
                        />

                        <input
                            type="number"
                            placeholder="Amount"
                            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                        />

                        <button
                            type="submit"
                            disabled={loading || !toWalletId || !amount}
                            className="w-full bg-blue-600 text-white p-3 md:p-4 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
                        >
                            {loading ? "Sending..." : "Transfer"}
                        </button>

                        {error && (
                            <p className="text-center text-sm text-red-500">
                            {error}
                            </p>
                        )}

                        {message && (
                            <p className="text-center text-sm text-green-500">
                            {message}
                            </p>
                        )}

                        </form>

                    </div>

                    </div>
);

}