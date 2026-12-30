import React, { useCallback, useState } from "react";
import { LanguageProvider } from "./context/LanguageContext";
import { StoryScrollProvider } from "./context/StoryScrollContext";
import { SmoothScroll } from "./components/SmoothScroll";
import { OrbitalBackdrop } from "./components/orbital/OrbitalBackdrop";
import { ScrollProgressBar } from "./components/ScrollProgressBar";
import { StoryProgress } from "./components/StoryProgress";
import {
  Hero,
  AboutBento,
  Projects,
  Skills,
  ExperienceTimeline,
  ContactSection,
} from "./components/sections";
import { Footer } from "./components/Footer";
import { Preloader } from "./components/Preloader";
import { willPlayPreloader } from "./lib/intro";

export const App: React.FC = () => {
  const [playIntro] = useState(willPlayPreloader);
  const [heroReady, setHeroReady] = useState(!playIntro);
  const [skyMoves, setSkyMoves] = useState(false);
  const [skyPaused, setSkyPaused] = useState(false);
  const handleLift = useCallback(() => setHeroReady(true), []);

  return (
    <LanguageProvider>
      <SmoothScroll>
        <StoryScrollProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-signal focus:text-void focus:font-mono focus:text-xs focus:font-medium focus:rounded-lg focus:shadow-lg"
          >
            Skip to content / ข้ามไปยังเนื้อหา
          </a>

          {playIntro && <Preloader onLift={handleLift} />}

          <ScrollProgressBar className="h-px bg-signal/70 min-[90rem]:hidden" />

          <div className="min-h-[100dvh] relative bg-void text-ink selection:bg-primary selection:text-void flex flex-col font-sans overflow-x-clip">
            <OrbitalBackdrop
              ready={heroReady}
              paused={skyPaused}
              onMoves={setSkyMoves}
            />

            <StoryProgress />

            <main
              id="main-content"
              tabIndex={-1}
              className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 short:pt-6 pb-20 sm:pb-32 outline-none"
            >
              <Hero
                ready={heroReady}
                skyMoves={skyMoves}
                skyPaused={skyPaused}
                onToggleSky={() => setSkyPaused((paused) => !paused)}
              />
              <AboutBento />
              <Projects />
              <Skills />
              <ExperienceTimeline />
              <ContactSection />
            </main>

            <Footer />
          </div>
        </StoryScrollProvider>
      </SmoothScroll>
    </LanguageProvider>
  );
};

export default App;
