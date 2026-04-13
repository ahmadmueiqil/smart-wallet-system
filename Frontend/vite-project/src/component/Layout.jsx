import { Outlet } from "react-router-dom";
import { Navbar } from "./NavBar";

export function Layout(){
    return(
    <div>
        <Navbar/>

        <div>
            <Outlet/>
        </div>

    </div>
    );
}