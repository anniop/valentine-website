import { useState } from "react";
import Confetti from "react-confetti";

export default function HiddenSurprise() {
  const [surprise, setSurprise] = useState(false);

  return (
    <section>
      {surprise && <Confetti />}

      <div style={{ marginTop: "50px" }}>
        <p style={{ fontSize: "14px", opacity: 0.6 }}>
          psst… click the little heart below 💗
        </p>

        <div
          onClick={() => setSurprise(true)}
          style={{
            fontSize: "35px",
            marginTop: "20px",
            cursor: "pointer",
            animation: "pulse 1.5s infinite",
          }}
        >
          💖
        </div>

        {surprise && (
          <div style={{ marginTop: "30px" }}>
            <h3>You are my favorite person in this world.</h3>
            <p style={{ marginTop: "15px" }}>
              And I will always choose you.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
