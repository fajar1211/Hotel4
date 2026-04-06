import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const FloatingBookButton = () => (
  <motion.div
    className="fixed bottom-8 right-8 z-40"
    initial={{ scale: 0 }}
    animate={{ scale: 1 }}
    transition={{ delay: 1, type: "spring" }}
  >
    <Link
      to="/contact"
      className="btn-book rounded-full px-6 py-4 shadow-xl flex items-center gap-2 text-xs"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
      Book Now
    </Link>
  </motion.div>
);

export default FloatingBookButton;
