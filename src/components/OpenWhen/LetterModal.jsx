import { motion } from "framer-motion";

export default function LetterModal({ content, onClose }) {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.3)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#fff",
          padding: "40px",
          borderRadius: "25px",
          maxWidth: "500px",
          textAlign: "center",
        }}
      >
        <p style={{ lineHeight: "1.8", fontSize: "17px" }}>{content}</p>

        <button
          onClick={onClose}
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            background: "#f8c8dc",
            borderRadius: "20px",
          }}
        >
          Close 💗
        </button>
      </motion.div>
    </div>
  );
}
