export default function About() {
    return (
        <div className="container" style={{ paddingBottom: "80px" }}>
            <header className="page-header">
                <span className="eyebrow">Our Story</span>
                <h1>Made with love,<br />just like Lola's.</h1>
            </header>

            <div className="about-layout">
                {/* Left Side: Text */}
                <div className="about-text">
                    <h2>A taste of home in every bite.</h2>
                    <p>
                        Homemade Haven started as a small family kitchen in Cebu, where the aroma of
                        simmering Humba and sizzling Lechon Kawali was a daily invitation for neighbors
                        to come over.
                    </p>
                    <p>
                        We believe that the best Filipino food isn't found in fancy restaurants—it's
                        found at the family dining table. That's why we cook everything from scratch,
                        using fresh local ingredients and traditional methods passed down through
                        generations.
                    </p>
                    <p>
                        Whether you're craving the sour comfort of Sinigang or the crispy perfection
                        of Ngohiong, we're here to serve you the honest, slow-cooked flavors of a
                        true Cebuano home.
                    </p>
                </div>

                {/* Right Side: Visual */}
                <div className="about-visual">
                    <div className="about-image-placeholder">
                        {/* You can replace this with an <img> tag later */}
                        <span>Family Kitchen Photo</span>
                    </div>
                    <blockquote className="about-quote">
                        "Lutong bahay isn't just food. It's a memory you can taste."
                    </blockquote>
                </div>
            </div>
        </div>
    );
}