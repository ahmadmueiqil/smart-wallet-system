import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import {
    Home,
    LayoutDashboard,
    ArrowRightLeft,
    List,
    LogOut,
    LogIn
} from "lucide-react";

export function Navbar() {
    const { token, logoutUser } = useAuth();
    const [menuOpen, setMenuOpen] = useState(false);

//link Style
    const LinkStyle = ({ isActive }) =>
        isActive
        ? "block p-3 bg-blue-100 text-blue-600 rounded-lg font-semibold"
        : "block p-3 bg-gray-100 md:bg-white rounded-lg hover:bg-gray-200 transition";

    return (
        <>
        {/** Navbar on larg media*/}
        <nav className="sticky top-0 z-50 bg-white shadow px-4 md:px-6 py-4 flex justify-between items-center">

            <h1 className="text-xl font-bold text-blue-600">
            SmartWallet
            </h1>

            {/* Desktop */}
            <div className="hidden md:flex gap-6 items-center">
            <NavLink to="/" className={LinkStyle} >
            <Home size={18} className="inline-block mr-1 text-center -mt-1"/>
            Home
            </NavLink>

            {token && (
                <>
                <NavLink to="/dashboard" className={LinkStyle}>
                <LayoutDashboard size={18}  className="inline-block mr-1 text-center -mt-1"/>
                Dashboard
                </NavLink>
                <NavLink to="/transfer" className={LinkStyle}>
                    <ArrowRightLeft size={18} className="inline-block mr-1 text-center -mt-1"/>
                    Transfer
                </NavLink>
                <NavLink to="/transactions" className={LinkStyle}>
                <List size={18} className="inline-block mr-1 text-center -mt-1"/>
                    Transactions
                    </NavLink>
                </>
            )}
            <div className="hidden md:block">
            {!token ? (
                <div className="flex gap-2">
                <NavLink
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    className="block text-center bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition"
                >
                    Login
                </NavLink>

                <NavLink
                    to="/register"
                    onClick={() => setMenuOpen(false)}
                    className="block text-center bg-gray-600 text-white p-3 rounded-lg hover:bg-gray-700 transition"
                >
                    Register
                </NavLink>
                </div>
                ) : (
                <button
                    onClick={() => {
                    logoutUser();
                    setMenuOpen(false);
                    }}
                    className=" bg-red-500 text-white p-3 rounded-lg hover:bg-red-600 transition"
                >
                    Logout
                </button>
                )}
                </div>
            </div>

            {/* Mobile Button */}
            <button
            className="md:hidden text-2xl"
            onClick={() => setMenuOpen(true)}
            >
            ☰
            </button>

        </nav>

        {/* Overlay when the menu in mobile open*/}
        {menuOpen && (
            <div
            className="fixed inset-0 bg-black/40 z-40"
            onClick={() => setMenuOpen(false)}
            />
        )}

        {/* Side Menu on mobile*/}
        <div className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg z-50 transform transition-transform duration-300
            ${menuOpen ? "translate-x-0" : "translate-x-full"}
        `}>
            <div className="p-6">

            {/* Close Button */}
            <button
                onClick={() => setMenuOpen(false)}
                className="mb-6 text-lg"
            >
                ✖
            </button>

            {/* Links */}
            <div className="space-y-3">

                <NavLink
                to="/"
                onClick={() => setMenuOpen(false)}
                className={LinkStyle}
                >
                <Home size={20} className="inline-block mr-5 text-center -mt-1"/>
                Home
                    
                </NavLink>

                {token && (
                <>
                    <NavLink
                    to="/dashboard"
                    onClick={() => setMenuOpen(false)}
                    className={LinkStyle}
                    >
                        <LayoutDashboard size={18}  className="inline-block mr-5 text-center -mt-1"/>
                    Dashboard
                    </NavLink>

                    <NavLink
                    to="/transfer"
                    onClick={() => setMenuOpen(false)}
                    className={LinkStyle}
                    >
                        <ArrowRightLeft size={18} className="inline-block mr-5 text-center -mt-1"/>
                    Transfer
                    </NavLink>

                    <NavLink
                    to="/transactions"
                    onClick={() => setMenuOpen(false)}
                    className={LinkStyle}
                    >
                        <List size={18} className="inline-block mr-5 text-center -mt-1"/>
                    Transactions
                    </NavLink>
                </>
                )}

                {!token ? (
                <div>
                <NavLink
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    className="block w-full text-center bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition"
                >
                    Login
                </NavLink>

                <NavLink
                    to="/register"
                    onClick={() => setMenuOpen(false)}
                    className="block w-full mt-3 text-center bg-gray-600 text-white p-3 rounded-lg hover:bg-gray-700 transition"
                >
                    Register
                </NavLink>
                </div>
                ) : (
                <button
                    onClick={() => {
                    logoutUser();
                    setMenuOpen(false);
                    }}
                    className=" bg-red-500 text-white p-3 rounded-lg hover:bg-red-600 transition"
                >
                    Logout
                </button>
                )}

            </div>

            </div>
        </div>
        </>
    );
}