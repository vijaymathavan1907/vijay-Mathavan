import React from "react";
import { User, Terminal, Cpu, Database, Eye } from "lucide-react";
import { cyberAudio } from "../utils/AudioController";

const About = () => {
  const handleHover = () => {
    cyberAudio.playHover();
  };

  const sysInfo = [
    { label: "OPERATOR", value: "Vijay Mathavan" },
    { label: "ACADEMICS", value: "SRM Institute of Science and Technology" },
    { label: "STREAM", value: "B.Tech CSE (Cyber Security)" },
    { label: "BATCH", value: "2025 - 2029" },
    { label: "BASE REGION", value: "Tamil Nadu, India" },
    { label: "SHELL ENGINE", value: "zsh / bash" },
    { label: "FAV DISTRO", value: "Kali Linux / Ubuntu" },
    { label: "STATUS", value: "ACTIVE_LEARNER_NODE" },
  ];

  const focusAreas = [
    {
      icon: <Terminal className="w-5 h-5 text-[var(--accent-color)]" />,
      title: "Linux Expertise",
      desc: "Deep immersion in system environments, automation, shell architectures, and deployment security logs."
    },
    {
      icon: <Eye className="w-5 h-5 text-emerald-400" />,
      title: "Ethical Hacking",
      desc: "Analyzing exploit mechanics, buffer overflows, active network analysis, and secure code architecture."
    },
    {
      icon: <Cpu className="w-5 h-5 text-purple-400" />,
      title: "Penetration Testing",
      desc: "Reconnaissance, mapping vulnerabilities, scanning endpoints, and drafting security remediation reports."
    },
    {
      icon: <Database className="w-5 h-5 text-amber-500" />,
      title: "OSINT & Audit",
      desc: "Leveraging public threat databases, tracking DNS leak records, and conducting vulnerability audits."
    }
  ];

  return (
    <section id="about" className="py-20 relative border-t border-slate-900 bg-black/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        
        {/* Title */}
        <div className="text-center mb-16 space-y-2">
          <span className="font-mono text-xs text-[var(--accent-color)] uppercase tracking-widest font-semibold block">
            // Profile Authentication
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-wide">
            WHO IS <span className="text-[var(--accent-color)]">VIJAY MATHAVAN</span>?
          </h2>
          <div className="w-16 h-1 bg-[var(--accent-color)] mx-auto shadow-[0_0_5px_var(--accent-color)]" />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Text Profile Column */}
          <div className="lg:col-span-6 space-y-6 flex flex-col justify-between">
            <div className="glass-panel p-6 sm:p-8 rounded-xl border border-slate-800 space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-800 pb-3 mb-2">
                <User className="w-5 h-5 text-[var(--accent-color)]" />
                <span className="font-mono text-xs font-semibold text-slate-300 uppercase tracking-widest">// Identity Parameters</span>
              </div>
              
              <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
                Hello! I am a passionate cybersecurity enthusiast currently pursuing my **B.Tech in Computer Science and Engineering (Cyber Security)** at SRM Institute of Science and Technology (2025–2029). 
              </p>
              
              <p className="text-slate-400 text-sm sm:text-base font-light leading-relaxed">
                My interest in computing sparked through a fascination with the Linux kernel and automated scripts, which quickly evolved into a dedicated passion for digital security and defensive operations. I specialize in setting up and securing environments, testing firewall limits, and writing automation scripts.
              </p>

              <p className="text-slate-400 text-sm sm:text-base font-light leading-relaxed">
                I keep a **continuous learning mindset** as cybersecurity is a rapidly evolving vector. My ultimate career objective is to graduate as a highly skilled cybersecurity professional, helping enterprise organizations harden their threat perimeters and defend critical digital assets.
              </p>
            </div>

            {/* Micro counters statistics */}
            <div className="grid grid-cols-2 gap-4">
              <div 
                className="glass-panel p-4 rounded-xl text-center border border-slate-900 group cursor-pointer"
                onMouseEnter={handleHover}
              >
                <div className="font-display font-black text-2xl text-[var(--accent-color)]">2029</div>
                <div className="font-mono text-[9px] text-slate-500 uppercase tracking-wider">Target Grad Year</div>
              </div>
              <div 
                className="glass-panel p-4 rounded-xl text-center border border-slate-900 group cursor-pointer"
                onMouseEnter={handleHover}
              >
                <div className="font-display font-black text-2xl text-purple-400">100%</div>
                <div className="font-mono text-[9px] text-slate-500 uppercase tracking-wider">Learning Uptime</div>
              </div>
            </div>
          </div>

          {/* Sysinfo Terminal Column */}
          <div className="lg:col-span-6 flex">
            <div className="glass-panel w-full p-6 rounded-xl border border-slate-800 flex flex-col justify-between scanlines">
              
              {/* Sysinfo Banner */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3 font-mono text-[10px] text-slate-500 tracking-wider">
                  <span>SYSTEM_SPEC_MODULE // LOCALHOST</span>
                  <span className="text-emerald-500 select-none">READY</span>
                </div>

                <div className="font-mono space-y-2 text-xs sm:text-sm">
                  {sysInfo.map((info, index) => (
                    <div key={index} className="flex flex-col sm:flex-row py-1 sm:py-0.5 border-b border-slate-900/40 sm:border-none">
                      <span className="text-slate-500 font-bold sm:w-36 tracking-wider select-none">
                        {info.label}:
                      </span>
                      <span className="text-[var(--accent-color)] font-medium">
                        {info.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Graphical Network Diagnostics Map Simulation */}
              <div className="border border-slate-900 rounded-lg p-3 bg-black/40 mt-6 font-mono text-[10px] space-y-2 select-none">
                <div className="text-slate-500 flex justify-between">
                  <span>SEC_SCANNER_DIAGNOSTICS</span>
                  <span className="animate-pulse text-glow-green text-emerald-400">ONLINE</span>
                </div>
                <div className="h-1 bg-slate-900 rounded overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[var(--accent-color)] to-purple-500 rounded animate-[pulse-glow_2s_infinite]" style={{ width: '80%' }} />
                </div>
                <div className="flex justify-between text-slate-600 text-[8px]">
                  <span>RECON: 100%</span>
                  <span>HARDENING: 85%</span>
                  <span>COMPLIANCE: SECURE</span>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Focus Areas cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {focusAreas.map((area, i) => (
            <div
              key={i}
              onMouseEnter={handleHover}
              className="glass-panel p-6 rounded-xl border border-slate-900 flex flex-col gap-4 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent-color)]/20"
            >
              <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                {area.icon}
              </div>
              <div className="space-y-1">
                <h3 className="font-display font-semibold text-sm text-slate-200 tracking-wide">
                  {area.title}
                </h3>
                <p className="text-slate-400 text-xs font-light leading-relaxed">
                  {area.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default About;
