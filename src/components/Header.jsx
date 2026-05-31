import React, { useState, useEffect } from "react";
import { Menu, X, Shield, Volume2, VolumeX, Sun, Moon } from "lucide-react";
import { cyberAudio } from "../utils/AudioController";

const Header = ({ colorPreset, setColorPreset, isLightMode, setIsLightMode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Update dynamic CSS variables when preset changes
  useEffect(() => {
    const root = document.documentElement;
    let colorHex = "#00f0ff";
    let colorRgb = "0, 240, 255";

    if (isLightMode) {
      colorHex = "#3b82f6";
      colorRgb = "59, 130, 246";
    } else {
      switch (colorPreset) {
        case "green":
          colorHex = "#39ff14";
          colorRgb = "57, 255, 20";
          break;
        case "purple":
          colorHex = "#bd00ff";
          colorRgb = "189, 0, 255";
          break;
        case "blue":
        default:
          colorHex = "#00f0ff";
          colorRgb = "0, 240, 255";
          break;
      }
    }

    root.style.setProperty("--accent-color", colorHex);
    root.style.setProperty("--accent-color-rgb", colorRgb);
  }, [colorPreset, isLightMode]);

  const toggleSound = () => {
    const currentMute = cyberAudio.toggleMute();
    setIsMuted(currentMute);
    if (!currentMute) {
      cyberAudio.playKeyPress();
    }
  };

  const handleNavClick = (targetId) => {
    setIsOpen(false);
    cyberAudio.playHover();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const changeColorPreset = (preset) => {
    setColorPreset(preset);
    cyberAudio.playAccessGranted();
  };

  const toggleTheme = () => {
    setIsLightMode(!isLightMode);
    cyberAudio.playBoot();
  };

  const navItems = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Skills", id: "skills" },
    { label: "Projects", id: "projects" },
    { label: "Timeline", id: "education" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 glass-panel border-b border-white/5 bg-black/70 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => handleNavClick("home")}
          >
            <Shield className="w-6 h-6 text-[var(--accent-color)] group-hover:rotate-12 transition-transform duration-300" />
            <span className="font-display font-black text-lg tracking-wider bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              VIJAY<span className="text-[var(--accent-color)] font-extrabold font-mono">.19</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="px-3 py-2 rounded-md text-xs font-mono text-slate-400 hover:text-white hover:bg-white/5 transition-all duration-200 uppercase tracking-widest relative group cursor-pointer"
              >
                {item.label}
                <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-[var(--accent-color)] transition-all duration-300 group-hover:w-3/4 group-hover:left-[12.5%]" />
              </button>
            ))}
          </nav>

          {/* Configuration Utilities */}
          <div className="flex items-center gap-4">
            
            {/* Color Accent Picker (only in dark mode) */}
            {!isLightMode && (
              <div className="hidden sm:flex items-center gap-1.5 bg-black/40 px-2.5 py-1.5 rounded-full border border-slate-800">
                <button
                  onClick={() => changeColorPreset("blue")}
                  className={`w-3.5 h-3.5 rounded-full bg-cyan-400 cursor-pointer transition-all duration-200 ${
                    colorPreset === "blue" ? "ring-2 ring-white scale-110" : "opacity-60 hover:opacity-100"
                  }`}
                  title="Neon Blue Accent"
                />
                <button
                  onClick={() => changeColorPreset("green")}
                  className={`w-3.5 h-3.5 rounded-full bg-emerald-400 cursor-pointer transition-all duration-200 ${
                    colorPreset === "green" ? "ring-2 ring-white scale-110" : "opacity-60 hover:opacity-100"
                  }`}
                  title="Cyber Green Accent"
                />
                <button
                  onClick={() => changeColorPreset("purple")}
                  className={`w-3.5 h-3.5 rounded-full bg-purple-500 cursor-pointer transition-all duration-200 ${
                    colorPreset === "purple" ? "ring-2 ring-white scale-110" : "opacity-60 hover:opacity-100"
                  }`}
                  title="Cyber Purple Accent"
                />
              </div>
            )}

            {/* Mute/Unmute toggle */}
            <button
              onClick={toggleSound}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
              title={isMuted ? "Unmute Sound" : "Mute Sound"}
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-[var(--accent-color)]" />}
            </button>

            {/* Dark/Light mode toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
              title={isLightMode ? "Switch to Dark Terminal" : "Switch to Light System"}
            >
              {isLightMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-yellow-400" />}
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => {
                setIsOpen(!isOpen);
                cyberAudio.playHover();
              }}
              className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-900 bg-black/95 backdrop-blur-lg">
          <div className="px-2 pt-2 pb-4 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="block w-full text-left px-4 py-2.5 rounded-md text-sm font-mono text-slate-400 hover:text-white hover:bg-white/5 transition-all uppercase tracking-wider cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            {/* Mobile Color Accent Picker */}
            {!isLightMode && (
              <div className="flex items-center gap-3 px-4 py-3 border-t border-slate-950 mt-2">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Select Protocol Accent:</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => changeColorPreset("blue")}
                    className={`w-4 h-4 rounded-full bg-cyan-400 cursor-pointer ${
                      colorPreset === "blue" ? "ring-2 ring-white scale-110" : "opacity-60"
                    }`}
                  />
                  <button
                    onClick={() => changeColorPreset("green")}
                    className={`w-4 h-4 rounded-full bg-emerald-400 cursor-pointer ${
                      colorPreset === "green" ? "ring-2 ring-white scale-110" : "opacity-60"
                    }`}
                  />
                  <button
                    onClick={() => changeColorPreset("purple")}
                    className={`w-4 h-4 rounded-full bg-purple-500 cursor-pointer ${
                      colorPreset === "purple" ? "ring-2 ring-white scale-110" : "opacity-60"
                    }`}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Scroll Progress Bar */}
      <div 
        className="h-0.5 bg-gradient-to-r from-[var(--accent-color)] to-purple-500 shadow-[0_0_5px_var(--accent-color)] transition-all duration-100"
        style={{ width: `${scrollProgress}%` }}
      />
    </header>
  );
};

export default Header;
