import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function NavbarComp() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        <header className="navbar">
            <div className="logo">
                <Link to="/">FAS</Link>
            </div>
            <nav>
                <div className={`togglebtn ${isOpen ? "click" : ""}`} onClick={toggleMenu}>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
                <ul className={`nav-links ${isOpen ? "open" : ""}`}>
                    <li><NavLink to="/profile" onClick={() => setIsOpen(false)}>profil</NavLink></li>
                    <li><NavLink to="/services" onClick={() => setIsOpen(false)}>services</NavLink></li>
                    <li><NavLink to="/portfolio" onClick={() => setIsOpen(false)}>portofolio</NavLink></li>
                    <li><NavLink to="/contact" onClick={() => setIsOpen(false)}>contact</NavLink></li>
                    {/* <li><a href="/cv.png" target="_blank" onClick={() => setIsOpen(false)}>CV</a></li> */}
                </ul>
            </nav>
        </header>
    );
}