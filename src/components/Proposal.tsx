import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

function Proposal() {
  const [answer, setAnswer] = useState<"yes" | "time" | null>(null);

  const celebrate = () => {
    confetti({
      particleCount: 180,
      spread: 120,
      origin: { y: 0.6 },
    });

    setAnswer("yes");
  };

  const needTime = () => {
    setAnswer("time");
  };

  return (
    <section id="proposal" className="page-spotlight">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="glass"
        style={{
          maxWidth: "800px",
          width: "100%",
          textAlign: "center",
          padding: "50px",
        }}
      >
        <div
          style={{
            fontSize: "5rem",
            marginBottom: "20px",
          }}
        >
          🌹
        </div>

        <h2
          className="glow page-title"
          style={{
            marginBottom: "25px",
          }}
        >
          Will You Be My Girlfriend? ❤️
        </h2>

        <p
          style={{
            marginBottom: "40px",
            color: "#e5e5e5",
            lineHeight: "2",
          }}
        >
        
        </p>

        {answer === null && (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "20px",
              flexWrap: "wrap",
            }}
          >
            <button
              className="primary"
              onClick={celebrate}
            >
              💖 Yes
            </button>

            <button
              className="secondary"
              onClick={needTime}
            >
              🌸 I Need Time
            </button>
          </div>
        )}

        <AnimatePresence>
          {answer === "yes" && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              style={{ marginTop: "40px" }}
            >
              <h2
                style={{
                  color: "#ff4d9d",
                  marginBottom: "20px",
                }}
              >
                ❤️ Thank You ❤️
              </h2>

              <p
                style={{
                  lineHeight: "2",
                }}
              >
                You just made this moment unforgettable.

                <br />

                Thank you for saying yes.

                <br />

                I promise to always respect, support,
                and appreciate you.
              </p>
            </motion.div>
          )}

          {answer === "time" && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              style={{ marginTop: "40px" }}
            >
              <h2
                style={{
                  color: "#FFD166",
                  marginBottom: "20px",
                }}
              >
                🌙 Of Course
              </h2>

              <p
                style={{
                  lineHeight: "2",
                }}
              >
                Take all the time you need.

                <br />

                Some decisions deserve patience.

                <br />

                Whatever your answer becomes,
                thank you for listening to my heart.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

export default Proposal;