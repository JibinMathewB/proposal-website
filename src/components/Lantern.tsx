import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lamp, Heart, ArrowRight } from "lucide-react";

interface LanternProps {
  onNext: () => void;
}

function Lantern({ onNext }: LanternProps) {
  const [opened, setOpened] = useState(false);

  return (
    <section id="lantern" className="page-spotlight">
      <motion.h2
        className="glow page-title"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{ marginBottom: "20px" }}
      >
        One More Thing...
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7 }}
        style={{ color: "#dddddd", marginBottom: "50px" }}
      >
        Tap the lantern to discover something I wanted to tell you.
      </motion.p>

      {/* Floating Lantern */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{
          y: [0, -18, 0],
          opacity: 1,
          scale: 1,
        }}
        transition={{
          repeat: Infinity,
          duration: 3,
          ease: "easeInOut",
          delay: 0.2,
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setOpened(true)}
        style={{
          cursor: "pointer",
          marginBottom: "50px",
        }}
      >
        <Lamp
          size={90}
          color="#FFD166"
          style={{
            filter: "drop-shadow(0 0 20px #FFD166)",
          }}
        />
      </motion.div>

      <AnimatePresence>
        {opened && (
          <motion.div
            className="glass letter-card"
            initial={{
              opacity: 0,
              scale: 0.8,
              y: 50,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.9,
            }}
            transition={{
              duration: 0.6,
            }}
            style={{
              maxWidth: "700px",
              textAlign: "center",
            }}
          >
            <Heart
              size={50}
              color="#ff4d9d"
              style={{
                marginBottom: "20px",
              }}
            />

            <h3
              className="page-title"
              style={{
                marginBottom: "20px",
                fontSize: "2rem",
              }}
            >
              A Letter For You ❤️
            </h3>

            <p
              className="letter-text"
              style={{
                whiteSpace: "pre-line",
              }}
            >
              {` 
              Thank you for being yourself.. You inspired me to become a
                better version of myself. No matter what your answer is,
                you'll always have my respect and gratitude..,
                
                Thank you...

For every smile....

For every conversation.. For every little memory that became important 
without you even knowing....

I don't know , how to say this to you ....
And , i dont know how you take it ...

Whatever your answer may be...
Our friendship shouldn't break anymore ...

And , Finally , Thank you for being you...❤️`}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {opened && (
        <motion.button
          onClick={onNext}
          className="secondary"
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.95 }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            marginTop: "18px",
          }}
        >
          Meet the moon <ArrowRight size={18} />
        </motion.button>
      )}
    </section>
  );
}

export default Lantern;