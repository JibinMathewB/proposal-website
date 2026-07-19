import { useMemo } from "react";

interface Star {
  id: number;
  size: number;
  top: number;
  left: number;
  delay: number;
  duration: number;
  opacity: number;
}

function Background() {
  const stars = useMemo<Star[]>(() => {
    return Array.from({ length: 180 }, (_, i) => ({
      id: i,
      size: Math.random() * 3 + 1,
      top: Math.random() * 100,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: Math.random() * 4 + 3,
      opacity: Math.random() * 0.7 + 0.3,
    }));
  }, []);

  return (
    <>
      <div className="fixed inset-0 -z-20 overflow-hidden bg-gradient-to-b from-[#050816] via-[#081229] to-black">
        {/* Stars */}
        {stars.map((star) => (
          <span
            key={star.id}
            className="star"
            style={{
              width: `${star.size}px`,
              height: `${star.size}px`,
              top: `${star.top}%`,
              left: `${star.left}%`,
              opacity: star.opacity,
              animationDelay: `${star.delay}s`,
              animationDuration: `${star.duration}s`,
            }}
          />
        ))}

        {/* Moon Glow */}
        <div className="moon-glow" />

        {/* Nebula */}
        <div className="nebula nebula-one" />
        <div className="nebula nebula-two" />

        {/* Bottom Glow */}
        <div className="bottom-glow" />
      </div>
    </>
  );
}

export default Background;