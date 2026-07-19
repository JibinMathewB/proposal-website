import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { ChevronDown, Heart } from "lucide-react";

interface HeroProps {
  onNext: () => void;
}

function Hero({ onNext }: HeroProps) {
  const handleStart = () => {
    const music = document.getElementById("bg-music") as HTMLAudioElement | null;

    if (music) {
      music.volume = 0.2;
      music.play().catch(() => {
        console.log("Music autoplay blocked until user interaction.");
      });
    }

    onNext();
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 text-center page-spotlight">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-3xl"
      >
        <Heart
          size={70}
          color="#ff4d9d"
          style={{
            margin: "0 auto 30px",
            filter: "drop-shadow(0 0 25px #ff4d9d)",
          }}
        />

        <h1
          className="glow page-title"
          style={{
            marginBottom: "35px",
          }}
        >
          A Question From My Heart
        </h1>

        <div
          style={{
            minHeight: "170px",
            fontSize: "1.4rem",
            lineHeight: "2.1rem",
          }}
        >
          <TypeAnimation
            sequence={[
              "Hi...",
              1500,
              "I made something special for someone very special...",
              2000,
              "That someone is YOU. ❤️",
              2500,
            ]}
            speed={60}
            repeat={0}
          />
        </div>

        <motion.button
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.95,
          }}
          onClick={handleStart}
          className="primary"
          style={{
            marginTop: "40px",
          }}
        >
          Open My Heart ❤️
        </motion.button>

        <motion.div
          animate={{
            y: [0, 12, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
          style={{
            marginTop: "60px",
          }}
        >
          <ChevronDown size={34} />
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Hero;