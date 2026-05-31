import React from "react";
import { motion } from "framer-motion";
import { Code, ShieldCheck, TerminalSquare } from "lucide-react";
import { cyberAudio } from "../utils/AudioController";

const Skills = () => {
  const handleHover = () => {
    cyberAudio.playHover();
  };

  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code className="w-5 h-5 text-cyan-400" />,
      color: "blue",
      skills: [
        { name: "Python", level: 85 },
        { name: "Bash Scripting", level: 80 },
        { name: "C++", level: 75 },
        { name: "C", level: 70 },
        { name: "Java", level: 65 },
      ]
    },
    {
      title: "Cyber Security Core",
      icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
      color: "green",
      skills: [
        { name: "Ethical Hacking", level: 80 },
        { name: "Network Security", level: 75 },
        { name: "Vulnerability Assessment", level: 70 },
        { name: "OSINT (Intelligence)", level: 70 },
        { name: "Penetration Testing", level: 65 },
      ]
    },
    {
      title: "SecOps & Admin Tools",
      icon: <TerminalSquare className="w-5 h-5 text-purple-400" />,
      color: "purple",
      skills: [
        { name: "Kali Linux / Arch Linux", level: 90 },
        { name: "Ubuntu Linux Server", level: 85 },
        { name: "Nmap Port Scanner", level: 80 },
        { name: "Wireshark Packet Analyzer", level: 75 },
        { name: "Burp Suite Proxies", level: 70 },
        { name: "Metasploit Exploits", level: 65 },
        { name: "Git & GitHub Versioning", level: 80 },
      ]
    }
  ];

  // Helper to color levels
  const getProgressColor = (category) => {
    switch (category) {
      case "green":
        return "bg-gradient-to-r from-emerald-500 to-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.5)]";
      case "purple":
        return "bg-gradient-to-r from-purple-600 to-purple-400 shadow-[0_0_8px_rgba(168,85,247,0.5)]";
      case "blue":
      default:
        return "bg-gradient-to-r from-cyan-500 to-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.5)]";
    }
  };

  return (
    <section id="skills" className="py-20 relative border-t border-slate-900">
      {/* Background glow node */}
      <div className="absolute top-1/4 left-1/10 w-80 h-80 bg-[var(--accent-color)]/2 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 space-y-2">
          <span className="font-mono text-xs text-[var(--accent-color)] uppercase tracking-widest font-semibold block">
            // Core Competencies
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-wide">
            TECHNICAL <span className="text-[var(--accent-color)]">SKILLS ARSENAL</span>
          </h2>
          <div className="w-16 h-1 bg-[var(--accent-color)] mx-auto shadow-[0_0_5px_var(--accent-color)]" />
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {skillCategories.map((cat, idx) => (
            <div 
              key={idx}
              className="glass-panel rounded-2xl p-6 sm:p-8 border border-slate-800 flex flex-col gap-6 relative overflow-hidden group"
              onMouseEnter={handleHover}
            >
              
              {/* Dynamic light border glow highlight */}
              <div 
                className={`absolute top-0 left-0 w-full h-1 transition-all duration-300 ${
                  cat.color === "green" ? "bg-emerald-500/80" : cat.color === "purple" ? "bg-purple-500/80" : "bg-cyan-500/80"
                }`} 
              />

              {/* Title Section */}
              <div className="flex items-center gap-3 border-b border-slate-800/80 pb-4">
                <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                  {cat.icon}
                </div>
                <h3 className="font-display font-bold text-sm sm:text-base text-slate-200 tracking-wide">
                  {cat.title}
                </h3>
              </div>

              {/* Skill Cards list with sliding bar */}
              <div className="space-y-5 font-mono text-xs">
                {cat.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="space-y-2 text-left">
                    <div className="flex justify-between items-center text-slate-300 font-medium">
                      <span>{skill.name}</span>
                      <span 
                        className={
                          cat.color === "green" ? "text-emerald-400" : cat.color === "purple" ? "text-purple-400" : "text-cyan-400"
                        }
                      >
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress Track */}
                    <div className="h-2 w-full bg-slate-900/90 rounded border border-slate-950 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 1.2, ease: "easeOut", delay: sIdx * 0.08 }}
                        className={`h-full rounded ${getProgressColor(cat.color)}`}
                      />
                    </div>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
