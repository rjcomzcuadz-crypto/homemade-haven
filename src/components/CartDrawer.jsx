import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";
import { useNavigate } from "react-router-dom"; // <-- Import useNavigate
import "./CartDrawer.css";

export default function CartDrawer() {
    const {
        cart,
        updateQuantity,
        removeFromCart,
        cartTotal,
        clearCart,
        isCartOpen,
        setIsCartOpen
    } = useCart();

    const navigate = useNavigate(); // <-- Initialize navigate

    const handleClose = () => setIsCartOpen(false);

    const handleCheckout = () => {
        setIsCartOpen(false); // Close the drawer
        navigate("/checkout"); // Go to checkout page
    };

    return (
        <>
            <div className={`cart-overlay ${isCartOpen ? "open" : ""}`} onClick={handleClose}></div>

            <div className={`cart-drawer ${isCartOpen ? "open" : ""}`}>
                <div className="cart-header">
                    <h2>Your Order</h2>
                    <button className="cart-close" onClick={handleClose}>
                        <X size={24} />
                    </button>
                </div>

                <div className="cart-body">
                    {cart.length === 0 ? (
                        <div className="cart-empty">
                            <ShoppingBag size={48} strokeWidth={1} />
                            <p>Your cart is empty.</p>
                            <button className="btn btn-primary" onClick={handleClose}>Browse Menu</button>
                        </div>
                    ) : (
                        cart.map((item) => (
                            <div key={item.id} className="cart-item">
                                <img src={item.image} alt={item.name} className="cart-item-img" />
                                <div className="cart-item-details">
                                    <h4>{item.name}</h4>
                                    <span className="cart-item-price">₱{item.price}</span>

                                    <div className="cart-item-actions">
                                        <div className="qty-controls">
                                            <button onClick={() => updateQuantity(item.id, -1)}><Minus size={14} /></button>
                                            <span>{item.quantity}</span>
                                            <button onClick={() => updateQuantity(item.id, 1)}><Plus size={14} /></button>
                                        </div>
                                        <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {cart.length > 0 && (
                    <div className="cart-footer">
                        <div className="cart-total">
                            <span>Total</span>
                            <span>₱{cartTotal.toLocaleString()}</span>
                        </div>
                        {/* Updated Checkout Button */}
                        <button className="btn btn-primary checkout-btn" onClick={handleCheckout}>
                            Proceed to Checkout
                        </button>
                        <button className="clear-cart-btn" onClick={clearCart}>Clear Cart</button>
                    </div>
                )}
            </div>
        </>
    );
}