import React, { useState, useEffect } from "react";
import { Terminal, Shield, ArrowRight, Download, Server } from "lucide-react";
import { cyberAudio } from "../utils/AudioController";

const Hero = () => {
  const phrases = [
    "Cyber Security Student",
    "Linux Enthusiast",
    "Ethical Hacking Learner",
  ];
  
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  // Typewriter effect logic
  useEffect(() => {
    let timer;
    const fullText = phrases[currentPhraseIndex];

    const handleType = () => {
      if (!isDeleting) {
        // Typing text
        setDisplayedText(fullText.substring(0, displayedText.length + 1));
        setTypingSpeed(100); // stable typing pace

        if (displayedText === fullText) {
          // Finished typing, hold for a moment
          setTimerDelay(2000);
          setIsDeleting(true);
        }
      } else {
        // Deleting text
        setDisplayedText(fullText.substring(0, displayedText.length - 1));
        setTypingSpeed(40); // fast delete

        if (displayedText === "") {
          setIsDeleting(false);
          setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
          setTimerDelay(500);
        }
      }
    };

    const setTimerDelay = (delay) => {
      clearTimeout(timer);
      timer = setTimeout(handleType, delay);
    };

    timer = setTimeout(handleType, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentPhraseIndex]);

  const handleScrollClick = (id) => {
    cyberAudio.playHover();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleDownloadResume = () => {
    cyberAudio.playAccessGranted();
    
    // Simulate high-tech download handshake
    alert(
      "=== INITIATING RESUME DOWNLOAD HANDSHAKE ===\n" +
      "Connecting to SecDoc server...\n" +
      "Authorizing guest handshake token...\n" +
      "File: Vijay_Mathavan_Resume.pdf\n" +
      "Downloading encrypted package...\n\n" +
      "[System Notice] Ready for download! In a production deployment, this would serve Vijay's formatted resume PDF."
    );
  };

  return (
    <section 
      id="home" 
      className="min-h-screen flex items-center pt-24 pb-16 relative overflow-hidden cyber-grid"
    >
      {/* Visual glowing center radial background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--accent-color)]/5 rounded-full blur-[120px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Intro Details */}
        <div className="lg:col-span-7 space-y-6 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--accent-color)]/10 border border-[var(--accent-color)]/30 text-xs font-mono text-[var(--accent-color)] tracking-wider uppercase font-semibold animate-pulse">
            <Server className="w-3.5 h-3.5" />
            Security Node Active // Localhost
          </div>

          <div className="space-y-3">
            <span className="font-mono text-sm tracking-widest text-slate-400 block uppercase">
              // SecOps Initialization
            </span>
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight leading-none text-white">
              Hi, I'm <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent-color)] to-purple-400 font-black drop-shadow-[0_0_10px_rgba(var(--accent-color-rgb),0.3)]">
                Vijay Mathavan
              </span>
            </h1>
          </div>

          {/* Typewriter text line */}
          <div className="h-8 flex items-center font-mono text-base sm:text-xl text-slate-300">
            <span className="text-[var(--accent-color)] mr-2">&gt;</span>
            <span>{displayedText}</span>
            <span className="w-2 h-5 bg-[var(--accent-color)] ml-1 animate-terminal-cursor" />
          </div>

          <p className="text-slate-400 max-w-xl text-sm sm:text-base font-light leading-relaxed">
            I am a Computer Science student specializing in **Cybersecurity** at SRM Institute of Science and Technology. 
            Passionate about ethical hacking, shell automation, threat vector audits, and maintaining hardened Linux deployments.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              onClick={() => handleScrollClick("projects")}
              className="px-6 py-3 rounded-lg font-mono text-xs font-bold uppercase tracking-wider bg-[var(--accent-color)] text-black shadow-[0_0_15px_rgba(var(--accent-color-rgb),0.4)] hover:shadow-[0_0_25px_rgba(var(--accent-color-rgb),0.7)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer border border-[var(--accent-color)]"
            >
              View Projects
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => handleScrollClick("contact")}
              className="px-6 py-3 rounded-lg font-mono text-xs font-bold uppercase tracking-wider text-white border border-slate-700 hover:border-[var(--accent-color)] hover:bg-[var(--accent-color)]/5 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              Contact Me
              <Terminal className="w-4 h-4 text-[var(--accent-color)]" />
            </button>

            <button
              onClick={handleDownloadResume}
              className="px-6 py-3 rounded-lg font-mono text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white border border-slate-800 hover:border-purple-500 hover:bg-purple-500/5 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              Download Resume
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Cyber Profile Container */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 group">
            
            {/* HUD Outer Circular Rotator */}
            <div className="absolute inset-0 rounded-full border border-dashed border-[var(--accent-color)]/25 animate-[spin_40s_linear_infinite] pointer-events-none" />
            
            {/* HUD Hexagonal Inner Rotator */}
            <div className="absolute -inset-4 rounded-full border border-[var(--accent-color)]/10 animate-[spin_20s_linear_infinite_reverse] pointer-events-none" />

            {/* Glowing Corner Accents */}
            <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-[var(--accent-color)] pointer-events-none" />
            <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-[var(--accent-color)] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-[var(--accent-color)] pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-[var(--accent-color)] pointer-events-none" />

            {/* Holographic HUD Stats Panel (Floating on Top) */}
            <div className="absolute -top-3 -right-6 glass-panel border border-[var(--accent-color)]/20 px-3 py-1.5 rounded font-mono text-[9px] text-[var(--accent-color)] flex items-center gap-1.5 shadow-lg select-none">
              <Shield className="w-3 h-3 animate-pulse" />
              FIREWALL: BYPASSED
            </div>

            <div className="absolute -bottom-3 -left-6 glass-panel border border-purple-500/20 px-3 py-1.5 rounded font-mono text-[9px] text-purple-400 flex items-center gap-1.5 shadow-lg select-none">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              PORT 443 SECURED
            </div>

            {/* Profile Avatar Mask */}
            <div className="w-full h-full rounded-2xl overflow-hidden border border-white/10 relative p-1 bg-gradient-to-tr from-slate-950 to-slate-900 shadow-2xl">
              <img 
                src="/cyber_avatar.png" 
                alt="Vijay Mathavan" 
                className="w-full h-full object-cover rounded-xl opacity-90 group-hover:scale-105 transition-transform duration-500"
              />
              {/* Scanline Overlay Grid */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
              <div className="absolute inset-0 w-full h-0.5 bg-[var(--accent-color)]/20 shadow-[0_0_10px_var(--accent-color)] animate-[scanline_4s_linear_infinite] pointer-events-none" />
            </div>
            
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
