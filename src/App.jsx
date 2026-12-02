import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import Toast from "./components/Toast.jsx";
import Home from "./pages/Home.jsx";
import Menu from "./pages/Menu.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Checkout from "./pages/Checkout.jsx";

export default function App() {
  const [toastVisible, setToastVisible] = useState(false);

  return (
    // Added a flex column layout to the whole app
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Navbar />
      
      {/* This div will grow to fill the screen, pushing the footer down */}
      <div style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home showToast={() => setToastVisible(true)} />} />
          <Route path="/menu" element={<Menu showToast={() => setToastVisible(true)} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </div>

      <Footer />
      <CartDrawer />
      
      <Toast 
        message="Added to cart!" 
        isVisible={toastVisible} 
        onClose={() => setToastVisible(false)} 
      />
    </div>
  );
}
