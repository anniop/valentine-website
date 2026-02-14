import { useState } from "react";

export default function MemoryCard({ image, caption }) {
  const [showCaption, setShowCaption] = useState(false);

  return (
    <div
      onClick={() => setShowCaption(!showCaption)}
      style={{
        width: "250px",
        background: "#fff",
        padding: "15px",
        borderRadius: "15px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
        transform: "rotate(-2deg)",
        transition: "0.3s",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "rotate(0deg) translateY(-8px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "rotate(-2deg)";
      }}
    >
      <img
        src={image}
        alt="memory"
        style={{
          width: "100%",
          borderRadius: "10px",
          marginBottom: "10px",
        }}
      />

      {showCaption && (
        <p style={{ fontSize: "14px", lineHeight: "1.6" }}>
          {caption}
        </p>
      )}
    </div>
  );
}
