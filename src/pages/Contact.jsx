import { useState } from "react";

export default function Contact() {
    const [status, setStatus] = useState("idle"); // idle, submitting, success, error

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("submitting");

        const formData = new FormData(e.target);

        try {
            // Your actual Formspree endpoint
            const response = await fetch("https://formspree.io/f/mdegqyoa", {
                method: "POST",
                body: formData,
                headers: {
                    Accept: "application/json",
                },
            });

            if (response.ok) {
                setStatus("success");
                e.target.reset(); // Clears the form fields on success
            } else {
                setStatus("error");
            }
        } catch (error) {
            setStatus("error");
        }
    };

    return (
        <div className="container" style={{ paddingBottom: "80px" }}>
            <header className="page-header">
                <span className="eyebrow">Visit Us</span>
                <h1>Come say hello.</h1>
            </header>

            <div className="contact-layout">
                {/* Left Side: Info */}
                <div className="contact-info">
                    <div className="info-block">
                        <h3>Location</h3>
                        <p>12 Colon St., Cebu City<br />Cebu, Philippines 6000</p>
                    </div>
                    <div className="info-block">
                        <h3>Hours</h3>
                        <p>Monday – Saturday<br />10:00 AM – 9:00 PM</p>
                        <p style={{ color: "var(--terracotta)", marginTop: "8px" }}>Closed on Sundays</p>
                    </div>
                    <div className="info-block">
                        <h3>Contact</h3>
                        <p>Phone: (032) 555-0123<br />Email: hello@homemadehaven.ph</p>
                    </div>
                </div>

                {/* Right Side: Form */}
                <form className="contact-form" onSubmit={handleSubmit}>
                    <h3>Send us a message</h3>

                    <div className="form-group">
                        <label>Name</label>
                        <input
                            type="text"
                            name="name"
                            required
                            placeholder="Your name"
                        />
                    </div>

                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            required
                            placeholder="you@example.com"
                            pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"
                            title="Please enter a valid email address (e.g., juan@gmail.com)"
                        />
                    </div>

                    <div className="form-group">
                        <label>Phone Number (PH)</label>
                        <input
                            type="tel"
                            name="phone"
                            required
                            placeholder="0912 345 6789"
                            pattern="^(09|\+639)\d{9}$"
                            title="Please enter a valid PH number (e.g., 09123456789 or +639123456789)"
                        />
                    </div>

                    <div className="form-group">
                        <label>Message</label>
                        <textarea
                            name="message"
                            rows="4"
                            required
                            placeholder="How can we help you?"
                        ></textarea>
                    </div>

                    {/* Status Messages */}
                    {status === "success" && (
                        <p style={{ color: "var(--green)", marginBottom: "16px", fontWeight: "600" }}>
                            Salamat! Your message has been sent successfully.
                        </p>
                    )}
                    {status === "error" && (
                        <p style={{ color: "#c0392b", marginBottom: "16px", fontWeight: "600" }}>
                            Oops! Something went wrong. Please try again.
                        </p>
                    )}

                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={status === "submitting"}
                    >
                        {status === "submitting" ? "Sending..." : "Send Message"}
                    </button>
                </form>
            </div>
        </div>
    );
}