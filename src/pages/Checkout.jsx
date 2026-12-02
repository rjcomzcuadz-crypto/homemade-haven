import { useState } from "react";
import { useCart } from "../context/CartContext.jsx";
import { Link } from "react-router-dom";
import { CheckCircle, MapPin, Navigation } from "lucide-react";

export default function Checkout() {
    const { cart, cartTotal, clearCart } = useCart();
    const [isSuccess, setIsSuccess] = useState(false);
    const [isLocating, setIsLocating] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        address: "",
        landmark: "", // New field
        payment: "cod"
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Browser Geolocation API
    const detectLocation = () => {
        if (!navigator.geolocation) {
            alert("Geolocation is not supported by your browser");
            return;
        }

        setIsLocating(true);
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                // We format it as a clickable Google Maps link for the delivery rider
                const mapsLink = `GPS: https://maps.google.com/?q=${latitude},${longitude}`;

                setFormData((prev) => ({
                    ...prev,
                    // Append the GPS link to the address
                    address: prev.address ? `${prev.address} | ${mapsLink}` : mapsLink
                }));
                setIsLocating(false);
            },
            (error) => {
                alert("Unable to retrieve your location. Please type it manually.");
                setIsLocating(false);
            }
        );
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate an API call
        setTimeout(() => {
            setIsSuccess(true);
            clearCart();
        }, 1000);
    };

    if (cart.length === 0 && !isSuccess) {
        return (
            <div className="container page-header">
                <h2>Your cart is empty</h2>
                <Link to="/menu" className="btn btn-primary" style={{ marginTop: "20px" }}>
                    Back to Menu
                </Link>
            </div>
        );
    }

    if (isSuccess) {
        return (
            <div className="container page-header" style={{ textAlign: "center", padding: "100px 0" }}>
                <CheckCircle size={64} style={{ color: "var(--green)", margin: "0 auto 24px" }} />
                <h1>Salamat, {formData.name}!</h1>
                <p style={{ color: "var(--muted)", margin: "16px 0 32px" }}>
                    Your order has been received. We are preparing it with love.<br />
                    (This is a mock checkout for portfolio purposes!)
                </p>
                <Link to="/menu" className="btn btn-primary">Order Again</Link>
            </div>
        );
    }

    return (
        <div className="container" style={{ paddingBottom: "80px" }}>
            <header className="page-header">
                <span className="eyebrow">Checkout</span>
                <h1>Complete your order</h1>
            </header>

            <div className="checkout-layout">
                {/* Left Side: Form */}
                <form className="checkout-form" onSubmit={handleSubmit}>
                    <h3>Delivery Details</h3>

                    <div className="form-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Juan Dela Cruz"
                        />
                    </div>

                    <div className="form-group">
                        <label>Phone Number</label>
                        <input
                            type="tel"
                            name="phone"
                            required
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="0912 345 6789"
                        />
                    </div>

                    <div className="form-group">
                        <label>Delivery Landmark (Optional)</label>
                        <input
                            type="text"
                            name="landmark"
                            value={formData.landmark}
                            onChange={handleChange}
                            placeholder="e.g., Beside Jollibee Lahug"
                        />
                    </div>

                    <div className="form-group">
                        <label style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            Complete Address
                            {/* The Geolocation Button */}
                            <button
                                type="button"
                                onClick={detectLocation}
                                disabled={isLocating}
                                style={{
                                    background: "none",
                                    border: "none",
                                    color: "var(--terracotta)",
                                    cursor: "pointer",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "4px",
                                    fontSize: "0.8rem",
                                    fontWeight: "600"
                                }}
                            >
                                <Navigation size={14} />
                                {isLocating ? "Locating..." : "Use My Location"}
                            </button>
                        </label>
                        <textarea
                            name="address"
                            required
                            rows="3"
                            value={formData.address}
                            onChange={handleChange}
                            placeholder="House number, Street, Barangay, City"
                        ></textarea>
                        {/* Helper text for the GPS link */}
                        {formData.address.includes("GPS:") && (
                            <p style={{ fontSize: "0.75rem", color: "var(--green)", marginTop: "6px" }}>
                                ✓ GPS coordinates attached successfully.
                            </p>
                        )}
                    </div>

                    <h3 style={{ marginTop: "32px" }}>Payment Method</h3>
                    <div className="form-group">
                        <label className="radio-label">
                            <input
                                type="radio"
                                name="payment"
                                value="cod"
                                checked={formData.payment === "cod"}
                                onChange={handleChange}
                            />
                            Cash on Delivery (COD)
                        </label>
                        <label className="radio-label">
                            <input
                                type="radio"
                                name="payment"
                                value="gcash"
                                checked={formData.payment === "gcash"}
                                onChange={handleChange}
                            />
                            GCash (Mock)
                        </label>
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ width: "100%", marginTop: "20px" }}>
                        Place Order (₱{cartTotal.toLocaleString()})
                    </button>
                </form>

                {/* Right Side: Order Summary */}
                <div className="checkout-summary">
                    <h3>Order Summary</h3>
                    <div className="summary-items">
                        {cart.map(item => (
                            <div key={item.id} className="summary-item">
                                <div>
                                    <span style={{ fontWeight: 600 }}>{item.quantity}x</span> {item.name}
                                </div>
                                <div>₱{(item.price * item.quantity).toLocaleString()}</div>
                            </div>
                        ))}
                    </div>
                    <div className="summary-total">
                        <span>Total</span>
                        <span>₱{cartTotal.toLocaleString()}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}