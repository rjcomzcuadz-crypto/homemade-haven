import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";
import "./Navbar.css";

const links = [
    { to: "/", label: "Home" },
    { to: "/menu", label: "Menu" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
];

export default function Navbar() { // <-- Removed props
    const [open, setOpen] = useState(false);
    // Destructure the cart state and setter
    const { cartCount, setIsCartOpen } = useCart();

    return (
        <header className="navbar">
            <div className="container navbar-inner">
                <Link to="/" className="brand" onClick={() => setOpen(false)}>
                    <span className="brand-mark">HH</span>
                    <span className="brand-name">Homemade Haven</span>
                </Link>

                <nav className={`nav-links ${open ? "open" : ""}`}>
                    {links.map((l) => (
                        <NavLink
                            key={l.to}
                            to={l.to}
                            end={l.to === "/"}
                            className={({ isActive }) => (isActive ? "active" : "")}
                            onClick={() => setOpen(false)}
                        >
                            {l.label}
                        </NavLink>
                    ))}
                </nav>

                <div className="nav-actions">
                    <button className="cart-btn" onClick={() => setIsCartOpen(true)} aria-label="Open cart">
                        <ShoppingBag size={22} />
                        {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                    </button>

                    <button
                        className="nav-toggle"
                        onClick={() => setOpen((o) => !o)}
                        aria-label="Toggle menu"
                    >
                        {open ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </div>
        </header>
    );
}