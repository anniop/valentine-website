import useLoveTimer from "../../hooks/useLoveTimer";

export default function LoveCounter() {
  // 🔥 CHANGE THIS DATE TO YOUR ANNIVERSARY
  const { days, hours, minutes } = useLoveTimer("2022-11-13");

  return (
    <section>
      <div className="container">
        <h2>We’ve Been Choosing Each Other For 💗</h2>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "40px",
            marginTop: "50px",
            flexWrap: "wrap",
          }}
        >
          <TimeBox value={days} label="Days" />
          <TimeBox value={hours} label="Hours" />
          <TimeBox value={minutes} label="Minutes" />
        </div>

        <p style={{ marginTop: "40px", fontSize: "16px" }}>
          And I’d choose you again in every lifetime.
        </p>
      </div>
    </section>
  );
}

function TimeBox({ value, label }) {
  return (
    <div
      style={{
        background: "#ffffff",
        padding: "30px",
        borderRadius: "20px",
        minWidth: "120px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
      }}
    >
      <h3 style={{ fontSize: "28px", marginBottom: "10px" }}>
        {value}
      </h3>
      <p>{label}</p>
    </div>
  );
}
