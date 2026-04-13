import { ProtectedRoute } from './routes/ProtectedRoute'
import { LoginPage } from './pages/LoginPage'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import { HomePage } from './pages/Home';
import { Layout } from './component/Layout';
import { TransferPage } from './pages/Transfer';
import { Transactions } from './pages/TransactionsPage';
import { RegisterPage } from './pages/RegisterPage';

function App() {

    return(
        <div>
        <Routes>
            
            <Route path="/" element={<Layout/>}>
                
                <Route index element={<HomePage/>}/>
                <Route path="login" element={<LoginPage/>}/>
                <Route path="register" element={<RegisterPage/>}/>

                <Route element={<ProtectedRoute />}>
                    <Route path="dashboard" element={<Dashboard/>}/>
                    <Route path="transfer" element={<TransferPage/>}/>
                    <Route path="transactions" element={<Transactions/>}/>
                </Route>
            </Route>

        </Routes>
            

        </div>
    )

}

export default App
