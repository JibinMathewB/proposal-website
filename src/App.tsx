import { useEffect, useState } from "react";
import "./index.css";

import Background from "./components/Background";
import Hero from "./components/Hero";
import Story from "./components/Story";
import Lantern from "./components/Lantern";
import Moon from "./components/Moon";
import Countdown from "./components/Countdown";
import Proposal from "./components/Proposal";
import Footer from "./components/Footer";
import MusicPlayer from "./components/MusicPlayer";

const screens = ["hero", "story", "lantern", "moon", "countdown", "proposal"] as const;
type Screen = (typeof screens)[number];

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("hero");

  const goNext = () => {
    setCurrentScreen((prev) => {
      const currentIndex = screens.indexOf(prev);
      const nextIndex = Math.min(currentIndex + 1, screens.length - 1);
      return screens[nextIndex] as Screen;
    });
  };

  useEffect(() => {
    document.body.style.overflow = "auto";
    document.documentElement.style.overflow = "auto";

    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <div className="app">
      <Background />
      <MusicPlayer />

      <main className="relative z-10">
        {currentScreen === "hero" && <Hero onNext={goNext} />}
        {currentScreen === "story" && <Story onNext={goNext} />}
        {currentScreen === "lantern" && <Lantern onNext={goNext} />}
        {currentScreen === "moon" && <Moon onNext={goNext} />}
        {currentScreen === "countdown" && <Countdown onComplete={goNext} />}
        {currentScreen === "proposal" && (
          <>
            <Proposal />
            <Footer />
          </>
        )}
      </main>
    </div>
  );
}

export default App;