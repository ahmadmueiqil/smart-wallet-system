


export function TransactionCard({ transaction }){
                    const walletId = Number( localStorage.getItem("walletId"));
                    const isIncoming = transaction.toWallet?.id === walletId;

                    const isFromMe =  transaction.fromWallet?.id === walletId;
                    const isToMe   = transaction.toWallet?.id === walletId;

                    const formattedDate = new Date(transaction.createdAt).toLocaleString(
                                "en-GB",
                                {
                                dateStyle: "medium",
                                timeStyle: "short",
                                }
                                );
                    return <div 

                        key={transaction.id}
                        className="bg-white shadow-md rounded-xl p-4 border"
                    >

                        <div className="flex justify-between">
                            <p className="text-gray-600">
                                From:{" "}
                                <span className="font-semibold">
                                    {isFromMe ? "You sent money" : transaction.fromWallet?.user?.name || "Unknown"}
                                </span>
                            </p>

                            <p className="text-gray-600">
                                To:{" "}
                                <span className="font-semibold">
                                    {isToMe ? "You received money" : transaction.toWallet?.user?.name || "Unknown"}
                                </span>
                            </p>
                        </div>


                        <div className="flex justify-between items-center mt-2">

                            <p className={
                            isIncoming
                                ? "text-green-600 font-500 text-lg"
                                : "text-red-600 font-500 text-lg"
                            }>
                            <span className="text-gray-600">Amount: </span>  {isIncoming ? "+" : "-"} {transaction.amount}
                            </p>



                        </div>

                        <p className="text-sm text-gray-400 mt-2">
                        📅{formattedDate}
                        </p>

                    </div>
}