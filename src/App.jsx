import React, { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { cyberAudio } from "./utils/AudioController";

// Components
import Header from "./components/Header";
import MatrixBg from "./components/MatrixBg";
import LoadingScreen from "./components/LoadingScreen";
import Hero from "./components/Hero";
import CyberTerminal from "./components/CyberTerminal";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [colorPreset, setColorPreset] = useState("blue"); // blue, green, purple
  const [isLightMode, setIsLightMode] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scroll for Back-To-Top trigger
  useEffect(() => {
    const handleScrollVisibility = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScrollVisibility);
    return () => window.removeEventListener("scroll", handleScrollVisibility);
  }, []);

  const handleScrollTop = () => {
    cyberAudio.playHover();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (isLoading) {
    return <LoadingScreen onFinished={() => setIsLoading(false)} />;
  }

  return (
    <div className={`min-h-screen relative overflow-x-hidden ${isLightMode ? "light-mode" : ""}`}>
      {/* Matrix Falling Code Background */}
      <MatrixBg colorPreset={colorPreset} density={0.95} />

      {/* Navigation Header */}
      <Header 
        colorPreset={colorPreset} 
        setColorPreset={setColorPreset}
        isLightMode={isLightMode}
        setIsLightMode={setIsLightMode}
      />

      {/* Main Showcase Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16 sm:space-y-24">
        
        {/* Hero Area */}
        <Hero />

        {/* Interactive Cyber terminal shell */}
        <section className="py-8">
          <div className="text-center mb-8 space-y-2">
            <span className="font-mono text-xs text-[var(--accent-color)] uppercase tracking-widest font-semibold block">
              // Live Console Terminal
            </span>
            <p className="text-slate-400 text-xs sm:text-sm font-light max-w-md mx-auto">
              Execute commands in the interactive zsh security terminal or run the exploit scanner simulation.
            </p>
          </div>
          <CyberTerminal />
        </section>

        {/* About Info */}
        <About />

        {/* Competencies Dashboard */}
        <Skills />

        {/* Project Labs */}
        <Projects />

        {/* Education Timeline */}
        <Education />

        {/* Certifications and Badges */}
        <Certifications />

        {/* Communications Gateway */}
        <Contact />

      </main>

      {/* Futuristic footer */}
      <footer className="border-t border-slate-900 bg-black/80 py-8 relative z-10 font-mono text-[10px] text-slate-500 text-center select-none">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <div>
            VIJAY MATHAVAN // PORTFOLIO CODES // COPYRIGHT © {new Date().getFullYear()}
          </div>
          <div className="text-[8px] text-slate-600 uppercase tracking-widest">
            Handcrafted with React + Tailwind CSS v4 + Framer Motion
          </div>
        </div>
      </footer>

      {/* Floating Back To Top Button */}
      {showScrollTop && (
        <button
          onClick={handleScrollTop}
          className="fixed bottom-6 right-6 z-40 p-3 rounded-lg bg-[var(--accent-color)] text-black shadow-[0_0_10px_rgba(var(--accent-color-rgb),0.4)] hover:shadow-[0_0_20px_rgba(var(--accent-color-rgb),0.8)] transition-all duration-300 hover:-translate-y-1 cursor-pointer select-none border border-[var(--accent-color)] animate-bounce"
          title="Back to Top"
        >
          <ArrowUp className="w-5 h-5 stroke-[2.5px]" />
        </button>
      )}
    </div>
  );
}

export default App;
