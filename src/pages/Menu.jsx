import { useState } from "react";
import { menuItems } from "../data/menu.js";
import DishCard from "../components/DishCard.jsx";
import "../components/DishCard.css";

const categories = ["All", "Starters", "Mains", "Desserts", "Drinks"];

export default function Menu({ showToast }) {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredItems = activeCategory === "All"
        ? menuItems
        : menuItems.filter(item => item.category === activeCategory);

    return (
        // Added inline paddingBottom here
        <div className="container" style={{ paddingBottom: "100px" }}>
            <header className="page-header">
                <span className="eyebrow">Our Menu</span>
                <h1>Home-cooked favorites</h1>
                <p>Traditional Cebuano flavors, slow-cooked and made from scratch every day.</p>
            </header>

            <div className="menu-filters">
                {categories.map(cat => (
                    <button
                        key={cat}
                        className={`filter-btn ${activeCategory === cat ? "active" : ""}`}
                        onClick={() => setActiveCategory(cat)}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="menu-grid">
                {filteredItems.map(dish => (
                    <DishCard key={dish.id} dish={dish} showToast={showToast} />
                ))}
            </div>
        </div>
    );
}