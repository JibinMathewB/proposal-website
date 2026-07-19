import { motion } from "framer-motion";
import { Star, ArrowRight } from "lucide-react";

interface StoryProps {
  onNext: () => void;
}

const stories = [
  {
    title: "Chapter 1",
    text: `I don't know exactly when it started... But somewhere between our conversations, smiles, and memories... you became my favorite person ,You probably don't realize it...

But someone started smiling a little more because you existed.`,
  },
  {
    title: "Chapter 2",
    text: `You became the reason I smiled without realizing it. Even ordinary days felt special because you were in them..,Some conversations end.

Some stay with you for years.`,
  },
  {
    title: "Chapter 3",
    text: `I don't know what tomorrow brings... but if there's one thing I'm sure of... it's that I want you to be part of my future..,Sometimes...

Home isn't a place.

It's a person.`,
  },
];

function Story({ onNext }: StoryProps) {
  return (
    <section id="story" className="page-spotlight">
      <motion.h2
        className="glow page-title"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{ marginBottom: "20px" }}
      >
        A Journey Through My Heart
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.7 }}
        style={{
          marginBottom: "60px",
          color: "#d6d6d6",
        }}
      >
        Every story has a beginning. This one started quietly...
      </motion.p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "30px",
          width: "100%",
          maxWidth: "1100px",
        }}
      >
        {stories.map((story, index) => (
          <motion.div
            key={index}
            className="glass"
            initial={{
              opacity: 0,
              y: 80,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: index * 0.2,
            }}
            whileHover={{
              y: -10,
              scale: 1.03,
            }}
            style={{
              textAlign: "center",
            }}
          >
            <Star
              size={40}
              color="#FFD166"
              style={{
                marginBottom: "20px",
              }}
            />

            <h3
              style={{
                marginBottom: "20px",
                fontSize: "2rem",
              }}
            >
              {story.title}
            </h3>

            <p
              style={{
                whiteSpace: "pre-line",
                color: "#ececec",
              }}
            >
              {story.text}
            </p>
          </motion.div>
        ))}
      </div>

      <motion.button
        onClick={onNext}
        className="secondary"
        whileHover={{ scale: 1.04, y: -2 }}
        whileTap={{ scale: 0.95 }}
        style={{
          marginTop: "35px",
          display: "inline-flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        Follow the lantern <ArrowRight size={18} />
      </motion.button>
    </section>
  );
}

export default Story;