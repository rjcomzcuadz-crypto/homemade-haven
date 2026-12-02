import { Link } from "react-router-dom";
import { Instagram, Facebook, MapPin, Phone } from "lucide-react";
import "./Footer.css";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-inner">
                <div>
                    <h3 className="footer-brand">Homemade Haven</h3>
                    <p className="footer-tag">Lutong bahay, just like home.</p>
                </div>

                <div className="footer-col">
                    <h4>Explore</h4>
                    <Link to="/menu">Menu</Link>
                    <Link to="/about">Our Story</Link>
                    <Link to="/contact">Contact</Link>
                </div>

                <div className="footer-col">
                    <h4>Visit</h4>
                    <span><MapPin size={15} /> 12 Colon St.</span>
                    <span className="footer-indent">Cebu City, 6000</span>
                    <span><Phone size={15} /> (032) 555-0123</span>
                </div>

                <div className="footer-col">
                    <h4>Follow</h4>
                    <a href="#" aria-label="Instagram"><Instagram size={18} /> Instagram</a>
                    <a href="#" aria-label="Facebook"><Facebook size={18} /> Facebook</a>
                </div>
            </div>
            <div className="footer-bottom">
                <div className="container">
                    © {new Date().getFullYear()} Homemade Haven. Made with love in Cebu.
                </div>
            </div>
        </footer>
    );
}