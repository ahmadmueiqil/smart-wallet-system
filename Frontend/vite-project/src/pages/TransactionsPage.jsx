import { useEffect, useState } from "react";
import { getAlltransactions } from "../services/transactionService";
import { TransactionCard } from "../component/TransactionCard";


export function Transactions(){
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchTransactions = async () => {
            try{
                setLoading(true);
                setError("");

                const data = await getAlltransactions();
                setTransactions(data);

            }catch(er){
                setError(er.message || "Failed to load transactions");
            }finally{
                setLoading(false);
            }
        }

        fetchTransactions();
    },[]);

    if (loading) {
        return <p className="text-center mt-10">Loading transactions...</p>;
    }

    if (error) {
        return <p className="text-red-500 text-center mt-10">{error}</p>;
    }

    if (transactions.length === 0) {
        return <p className="text-center mt-10">No transactions yet 📭</p>;
    }

    return(
        <div className="max-w-3xl mx-auto mt-6 md:mt-10 px-4">

            <h1 className="text-xl md:text-2xl font-bold mb-6 text-center">
            Transactions
            </h1>

            <div className="space-y-3 md:space-y-4 mb-16 md:mb-20">
            {transactions?.map((tr) => (
                <TransactionCard key={tr.id} transaction={tr}/>
            ))}
            </div>

        </div>
    )
}