import { Link } from "react-router-dom";
import { menuItems } from "../data/menu.js";
import DishCard from "../components/DishCard.jsx";
import { Utensils, Clock, Heart } from "lucide-react";
import "../components/DishCard.css";

export default function Home({ showToast }) {
    const featuredDishes = menuItems.slice(0, 3);

    return (
        <>
            {/* 1. SPLIT HERO SECTION */}
            <section className="hero-split container">
                <div className="hero-text">
                    <span className="eyebrow">Lutong Bahay · Cebu</span>
                    <h1 className="hero-title-dark">
                        Home-cooked Filipino<br />comfort, every day.
                    </h1>
                    <p className="hero-subtitle-dark">
                        Homemade Haven brings the flavors of a Cebuano family kitchen to your
                        table — slow-cooked, honest, and made from scratch.
                    </p>
                    <div className="hero-buttons">
                        <Link to="/menu" className="btn btn-primary">Order Now</Link>
                        <Link to="/about" className="btn btn-ghost">Our Story</Link>
                    </div>
                </div>

                <div className="hero-image-wrapper">
                    {/* A vibrant, bright Filipino food photo */}
                    <img
                        src="https://www.thepeachkitchen.com/wp-content/uploads/2025/03/Pork-Humba.png"
                        alt="Filipino food feast"
                        className="hero-image"
                    />
                </div>
            </section>

            {/* 2. FEATURES SECTION */}
            <section className="features-section">
                <div className="container features-grid">
                    <div className="feature-item">
                        <div className="feature-icon"><Utensils size={28} /></div>
                        <h3>Authentic Recipes</h3>
                        <p>Passed down through generations of Cebuano families.</p>
                    </div>
                    <div className="feature-item">
                        <div className="feature-icon"><Clock size={28} /></div>
                        <h3>Slow-Cooked</h3>
                        <p>We take the time to simmer our dishes for maximum flavor.</p>
                    </div>
                    <div className="feature-item">
                        <div className="feature-icon"><Heart size={28} /></div>
                        <h3>Made with Love</h3>
                        <p>Every order is prepared fresh, just like home.</p>
                    </div>
                </div>
            </section>

            {/* 3. FEATURED DISHES */}
            <section className="section-alt" style={{ paddingBottom: "100px" }}>
                <div className="container">
                    <div style={{ textAlign: "center", marginBottom: "48px", marginTop: "48px" }}>
                        <h2 style={{ fontSize: "2.5rem", marginBottom: "12px" }}>Featured Favorites</h2>
                        <p style={{ color: "var(--muted)", maxWidth: "600px", margin: "0 auto" }}>
                            The dishes our regulars can't get enough of.
                        </p>
                    </div>

                    <div className="menu-grid">
                        {featuredDishes.map(dish => (
                            <DishCard key={dish.id} dish={dish} showToast={showToast} />
                        ))}
                    </div>

                    <div style={{ textAlign: "center", marginTop: "48px" }}>
                        <Link to="/menu" className="btn btn-primary">View Full Menu</Link>
                    </div>
                </div>
            </section>
        </>
    );
}