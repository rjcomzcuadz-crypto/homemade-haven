import { useCart } from "../context/CartContext.jsx";
import { Plus } from "lucide-react";

export default function DishCard({ dish, showToast }) { // <-- Accept showToast
    const { addToCart } = useCart();

    const handleAdd = () => {
        addToCart(dish);
        if (showToast) showToast(); // Trigger the toast
    };

    return (
        <div className="dish-card">
            <img src={dish.image} alt={dish.name} className="dish-image" />
            <div className="dish-content">
                <div className="dish-header">
                    <h3>{dish.name}</h3>
                    <span className="dish-price">₱{dish.price}</span>
                </div>
                <p>{dish.description}</p>

                <button className="btn-add-cart" onClick={handleAdd}>
                    <Plus size={16} /> Add to Cart
                </button>
            </div>
        </div>
    );
}