import "./FloatingHearts.css";

export default function FloatingHearts() {
  return (
    <div className="hearts-container">
      {Array.from({ length: 15 }).map((_, index) => (
        <div key={index} className="heart"></div>
      ))}
    </div>
  );
}
