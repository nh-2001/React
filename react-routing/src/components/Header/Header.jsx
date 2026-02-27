import { NavLink } from "react-router-dom";
import Home from "../Home/Home";
import About from "../Home/About";

export default function Header() {
    return (
        <>

                <NavLink to="" className={({isActive}) => isActive ? "text-blue-500 font-bold" : ""}>
                    Home
                </NavLink>
                <NavLink to="about" className={({isActive}) => isActive ? "text-blue-500 font-bold" : ""}>
                    About
                </NavLink>
                <NavLink to="project" className={({isActive}) => isActive ? "text-blue-500 font-bold" : ""}>
                    Project
                </NavLink>
                <NavLink to="contact" className={({isActive}) => isActive ? "text-blue-500 font-bold" : ""}>
                    Contact
                </NavLink>

        </>
    )
}