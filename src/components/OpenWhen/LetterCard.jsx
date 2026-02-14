export default function LetterCard({ title, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: "#ffffff",
        padding: "25px",
        borderRadius: "20px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.05)",
        margin: "15px",
        transition: "0.3s",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-5px)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
    >
      <h3 style={{ fontWeight: "400" }}>{title}</h3>
    </div>
  );
}
