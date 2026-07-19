import { motion } from "framer-motion";
import { Heart } from "lucide-react";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        padding: "80px 20px",
        textAlign: "center",
        position: "relative",
      }}
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <Heart
          size={40}
          color="#ff4d9d"
          fill="#ff4d9d"
          style={{
            marginBottom: "20px",
            filter: "drop-shadow(0 0 15px #ff4d9d)",
          }}
        />

        <h2
          className="glow"
          style={{
            marginBottom: "20px",
          }}
        >
          Thank You ❤️
        </h2>

        <p
          style={{
            maxWidth: "650px",
            margin: "0 auto",
            color: "#d9d9d9",
            lineHeight: "2",
          }}
        >
          Thank you for taking the time to read my story.
          <br />
          No matter what your answer is, I genuinely appreciate you being here.
          <br />
          Some feelings are too special to remain unspoken, and this was my way
          of sharing mine..<br></br>
          
          And could you let me know , what your response is  :)
        </p>

        <motion.div
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
          style={{
            marginTop: "40px",
            fontSize: "1.2rem",
            color: "#ffb6d5",
          }}
        >
          ❤️ Wishing you happiness, always. ❤️
        </motion.div>

        <p
          style={{
            marginTop: "50px",
            color: "#888",
            fontSize: ".9rem",
          }}
        >
          © {year} • JIBIN • Made with ❤️ by someone who truly cares.
        </p>
      </motion.div>
    </footer>
  );
}

export default Footer;