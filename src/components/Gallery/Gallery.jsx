import { memories } from "../../data/memories";
import MemoryCard from "./MemoryCard";

export default function Gallery() {
  return (
    <section>
      <div className="container">
        <h2>Our Little Memories 📸</h2>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "30px",
            justifyContent: "center",
            marginTop: "50px",
          }}
        >
          {memories.map((memory) => (
            <MemoryCard
              key={memory.id}
              image={memory.image}
              caption={memory.caption}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
