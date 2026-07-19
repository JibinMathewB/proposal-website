import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Music2, VolumeX } from "lucide-react";

import pianoMusic from "../assets/music/piano.mp3";

function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.loop = true;
    audio.volume = 0.2;
  }, []);

  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
      return;
    }

    audio.pause();
    setIsPlaying(false);
  };

  return (
    <>
      <audio id="bg-music" ref={audioRef} loop preload="auto">
        <source src={pianoMusic} type="audio/mpeg" />
      </audio>

      <motion.button
        onClick={toggleMusic}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Toggle background music"
        style={{
          position: "fixed",
          top: "22px",
          right: "22px",
          padding: "12px 16px",
          borderRadius: "999px",
          border: "1px solid rgba(255,255,255,.16)",
          cursor: "pointer",
          zIndex: 999,
          background: "rgba(255,255,255,0.12)",
          backdropFilter: "blur(12px)",
          color: "white",
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          boxShadow: "0 0 20px rgba(255,255,255,.15)",
        }}
      >
        {isPlaying ? <Music2 size={18} /> : <VolumeX size={18} />}
        <span style={{ fontSize: "0.95rem", letterSpacing: "0.08em", textTransform: "uppercase" }}>
          {isPlaying ? "Music on" : "Music off"}
        </span>
      </motion.button>
    </>
  );
}

export default MusicPlayer;