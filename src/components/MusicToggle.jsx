import { useRef, useState } from "react";
import musicFile from "../assets/music.mp3";

export default function MusicToggle() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const toggleMusic = () => {
    if (!playing) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
    setPlaying(!playing);
  };

  return (
    <>
      <audio ref={audioRef} loop>
        <source src={musicFile} type="audio/mpeg" />
      </audio>

      <button
        onClick={toggleMusic}
        style={{
          position: "fixed",
          top: "20px",
          right: "20px",
          background: "#f8c8dc",
          padding: "12px 18px",
          borderRadius: "30px",
          boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
          zIndex: 1000,
        }}
      >
        {playing ? "Pause 🎶" : "Play 🎶"}
      </button>
    </>
  );
}
