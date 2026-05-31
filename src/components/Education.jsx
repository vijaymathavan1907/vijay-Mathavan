import React from "react";
import { GraduationCap, Calendar, BookOpen, Cpu } from "lucide-react";
import { cyberAudio } from "../utils/AudioController";

const Education = () => {
  const handleHover = () => {
    cyberAudio.playHover();
  };

  const timelineItems = [
    {
      id: 1,
      period: "2025 - 2026",
      milestone: "SecOps Initiation",
      title: "Vulnerability Reconnaissance & Fundamentals",
      institution: "SRM Institute of Science and Technology",
      details: [
        "Core computing modules, Linux system administrations, and command shell architectures.",
        "Hands-on scripting labs in Python and bash to automate system configuration checks.",
        "Introduction to cryptography networks and key exchange principles."
      ]
    },
    {
      id: 2,
      period: "2026 - 2027",
      milestone: "Subnet Audit Protocol",
      title: "Active Network Defenses & Exploit Analysis",
      institution: "SRM Institute of Science and Technology",
      details: [
        "Analyzing socket models, packet capture structures, and active firewall filtering configs.",
        "Penetration testing fundamentals: scanning subnet hosts, mapping vulnerabilities, and running Metasploit framework payloads.",
        "Auditing security boundaries using web browser proxy filters (Burp Suite Suite)."
      ]
    },
    {
      id: 3,
      period: "2027 - 2028",
      milestone: "Hardened Security Matrix",
      title: "Malware Analysis & Threat Auditing",
      institution: "SRM Institute of Science and Technology",
      details: [
        "Analyzing malware signatures, reverse engineering binary configurations, and auditing buffer overflow vector limits.",
        "Deep-dive training into web application vulnerabilities (OWASP Top 10) and SQL Injection vectors.",
        "Deploying Docker configurations to mimic enterprise security configurations."
      ]
    },
    {
      id: 4,
      period: "2028 - 2029",
      milestone: "Secops Capstone Launch",
      title: "Enterprise Penetration & Compliance",
      institution: "SRM Institute of Science and Technology",
      details: [
        "Drafting complete threat vulnerability logs and security remediation plans.",
        "Deploying server protection systems, IDS tools, and firewall routing regulations.",
        "Completing senior graduation research in Cybersecurity threat vector prevention."
      ]
    }
  ];

  return (
    <section id="education" className="py-20 relative border-t border-slate-900 bg-black/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        
        {/* Title */}
        <div className="text-center mb-16 space-y-2">
          <span className="font-mono text-xs text-[var(--accent-color)] uppercase tracking-widest font-semibold block">
            // Academic Coordinates
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-wide">
            EDUCATION <span className="text-[var(--accent-color)]">TIMELINE</span>
          </h2>
          <div className="w-16 h-1 bg-[var(--accent-color)] mx-auto shadow-[0_0_5px_var(--accent-color)]" />
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Vertical Connecting Central Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-2 bottom-2 w-0.5 bg-gradient-to-b from-[var(--accent-color)] via-purple-500 to-transparent shadow-[0_0_5px_var(--accent-color)] hidden md:block" />

          {/* Timeline Nodes */}
          <div className="space-y-12">
            {timelineItems.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div 
                  key={item.id} 
                  className={`flex flex-col md:flex-row items-stretch justify-between w-full relative ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                  onMouseEnter={handleHover}
                >
                  
                  {/* Central Node Indicator Dot */}
                  <div className="absolute left-1/2 -translate-x-1/2 top-8 w-4 h-4 rounded-full bg-black border-2 border-[var(--accent-color)] shadow-[0_0_8px_var(--accent-color)] z-10 hidden md:block group-hover:scale-125 transition-transform" />

                  {/* Node Content Card */}
                  <div className="w-full md:w-[45%]">
                    <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-800 relative hover:border-[var(--accent-color)]/30 group transition-all duration-300">
                      
                      {/* Floating Checkpoint Badge */}
                      <div className="flex justify-between items-center mb-4">
                        <div className="flex items-center gap-1.5 text-[9px] font-mono font-bold tracking-widest uppercase bg-[var(--accent-color)]/10 text-[var(--accent-color)] border border-[var(--accent-color)]/20 px-2 py-0.5 rounded">
                          <Cpu className="w-3 h-3" />
                          {item.milestone}
                        </div>
                        <div className="flex items-center gap-1 text-[10px] text-slate-500 font-mono">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{item.period}</span>
                        </div>
                      </div>

                      {/* Header details */}
                      <div className="space-y-2 text-left">
                        <h3 className="font-display font-bold text-sm sm:text-base text-white tracking-wide leading-tight">
                          {item.title}
                        </h3>
                        
                        <div className="flex items-center gap-2 font-mono text-[10px] text-slate-400 font-medium">
                          <GraduationCap className="w-4 h-4 text-purple-400" />
                          <span>{item.institution}</span>
                        </div>

                        {/* List details */}
                        <ul className="pt-4 space-y-2 font-sans text-xs text-slate-400 font-light list-none">
                          {item.details.map((detail, dIdx) => (
                            <li key={dIdx} className="flex gap-2 leading-relaxed">
                              <BookOpen className="w-3.5 h-3.5 text-[var(--accent-color)] shrink-0 mt-0.5" />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                    </div>
                  </div>

                  {/* Empty Spacer column (only on desktop) */}
                  <div className="w-[45%] hidden md:block" />

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Education;
