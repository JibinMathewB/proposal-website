import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";

interface CountdownProps {
  onComplete: () => void;
}

function Countdown({ onComplete }: CountdownProps) {
  const [count, setCount] = useState(3);

  useEffect(() => {
    if (count === 0) {
      const timer = window.setTimeout(() => {
        onComplete();
      }, 750);
      return () => window.clearTimeout(timer);
    }

    const timer = window.setTimeout(() => {
      setCount((prev) => prev - 1);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [count, onComplete]);

  return (
    <section id="countdown" className="page-spotlight">
      <motion.h2
        className="glow page-title"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        style={{ marginBottom: "30px" }}
      >
        A Soft Countdown...
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9 }}
        style={{
          display: "flex",
          gap: "20px",
          marginBottom: "45px",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "14px",
            padding: "14px 28px",
            borderRadius: "999px",
            background: "rgba(255,255,255,.08)",
            border: "1px solid rgba(255,255,255,.16)",
            boxShadow: "0 0 22px rgba(255,77,157,.22)",
          }}
        >
          <Sparkles size={18} color="#FFD166" />
          <span style={{ fontSize: "1.1rem", color: "#ffe7f3", letterSpacing: ".16em", textTransform: "uppercase" }}>
            The final moment
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.span
            key={count}
            initial={{ opacity: 0, y: 18, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -18, scale: 0.8 }}
            transition={{ duration: 0.45 }}
            style={{
              display: "inline-flex",
              justifyContent: "center",
              alignItems: "center",
              width: "110px",
              height: "110px",
              borderRadius: "50%",
              fontSize: "3.4rem",
              fontWeight: 700,
              background: "radial-gradient(circle, rgba(255,77,157,.38), rgba(255,77,157,.08))",
              border: "2px solid rgba(255,255,255,.16)",
              boxShadow: "0 0 35px rgba(255,77,157,.25)",
              color: "#fff7fb",
            }}
          >
            {count > 0 ? count : "♡"}
          </motion.span>
        </AnimatePresence>
      </motion.div>

      <motion.div
        animate={{
          scale: [1, 1.12, 1],
          rotate: [0, -4, 4, 0],
        }}
        transition={{
          duration: 1.2,
          repeat: Infinity,
        }}
        style={{
          marginBottom: "30px",
        }}
      >
        <Heart
          size={90}
          color="#ff4d9d"
          fill="#ff4d9d"
          style={{
            filter: "drop-shadow(0 0 25px #ff4d9d)",
          }}
        />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.4,
        }}
        style={{
          fontSize: "1.2rem",
          color: "#dddddd",
        }}
      >
        Every heartbeat led me here...
      </motion.p>
    </section>
  );
}

export default Countdown;