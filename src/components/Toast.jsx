import { useEffect } from "react";
import { CheckCircle } from "lucide-react";
import "./Toast.css";

export default function Toast({ message, isVisible, onClose }) {
    useEffect(() => {
        if (isVisible) {
            const timer = setTimeout(() => {
                onClose();
            }, 2500); // Disappears after 2.5 seconds
            return () => clearTimeout(timer);
        }
    }, [isVisible, onClose]);

    if (!isVisible) return null;

    return (
        <div className="toast-notification">
            <CheckCircle size={20} />
            <span>{message}</span>
        </div>
    );
}