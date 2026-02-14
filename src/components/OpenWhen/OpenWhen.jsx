import { useState } from "react";
import { letters } from "../../data/letters";
import LetterCard from "./LetterCard";
import LetterModal from "./LetterModal";

export default function OpenWhen() {
  const [selectedLetter, setSelectedLetter] = useState(null);

  return (
    <section>
      <div className="container">
        <h2>Open When 💌</h2>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            marginTop: "40px",
          }}
        >
          {letters.map((letter) => (
            <LetterCard
              key={letter.id}
              title={letter.title}
              onClick={() => setSelectedLetter(letter)}
            />
          ))}
        </div>
      </div>

      {selectedLetter && (
        <LetterModal
          content={selectedLetter.content}
          onClose={() => setSelectedLetter(null)}
        />
      )}
    </section>
  );
}
