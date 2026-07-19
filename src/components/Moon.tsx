import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface MoonProps {
  onNext: () => void;
}

function Moon({ onNext }: MoonProps) {
  return (
    <section id="moon" className="page-spotlight">
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "30px",
          width: "100%",
        }}
      >
        {/* Moon */}
        <motion.div
          animate={{
            scale: [1, 1.03, 1],
            opacity: [0.95, 1, 0.95],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            width: "220px",
            height: "220px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle at 30% 30%, #ffffff, #f3f3f3 45%, #d9d9d9 70%, #bdbdbd)",
            boxShadow:
              "0 0 40px rgba(255,255,255,.4), 0 0 100px rgba(255,255,255,.25)",
            marginBottom: "30px",
          }}
        />

        <motion.h2
          className="glow page-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Under the Same Moon...
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          style={{
            maxWidth: "700px",
            lineHeight: "2",
            color: "#e5e5e5",
            whiteSpace: "pre-line",
            fontSize: "1.1rem",
          }}
        >
          {`I kept wondering...

Should I tell you?

Or should I keep these feelings hidden forever?

But some feelings deserve honesty.

So here I am...

Choosing courage over silence.`}
        </motion.p>

        <motion.div
          animate={{
            y: [0, 10, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
          }}
          style={{
            marginTop: "30px",
            fontSize: "2rem",
          }}
        >
          🌙
        </motion.div>

        <motion.button
          onClick={onNext}
          className="secondary"
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.95 }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          Open the final countdown <ArrowRight size={18} />
        </motion.button>
      </div>
    </section>
  );
}

export default Moon;