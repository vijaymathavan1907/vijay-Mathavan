import React, { useState } from "react";
import { ExternalLink, Terminal, Play, RotateCcw } from "lucide-react";
import { cyberAudio } from "../utils/AudioController";

const GithubIcon = ({ className = "w-4 h-4" }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Projects = () => {
  const [filter, setFilter] = useState("all");
  const [activeSim, setActiveSim] = useState(null);
  const [simLogs, setSimLogs] = useState([]);
  const [isRunning, setIsRunning] = useState(false);

  const handleHover = () => {
    cyberAudio.playHover();
  };

  const projects = [
    {
      id: 1,
      title: "sys-audit.sh",
      category: "scripts",
      categoryName: "Linux Automation Scripts",
      desc: "Custom Bash scripting system to audit users, cron tasks, active ports, list open sockets, and check for rootkit configurations.",
      github: "https://github.com/vijay._19", // fallback or github link
      tools: ["Bash", "Cron", "Systemd", "Awk", "Sed"],
      logs: [
        "[*] Booting Security Auditor v1.2...",
        "[*] Scanning user lists in /etc/passwd...",
        "   | Found 3 user shells: root, vijay, guest",
        "[*] Auditing cronjobs (crontab -l)...",
        "   | CRITICAL: Temp script running under root authority in /tmp/init.sh",
        "[*] Checking active system ports...",
        "   | Port 22/tcp  (SSH)   - Listening",
        "   | Port 80/tcp  (HTTP)  - Listening",
        "   | Port 3000/tcp(Vite)  - Listening",
        "[*] Audit finished. Log exported to /var/log/sys_audit.log"
      ]
    },
    {
      id: 2,
      title: "net-watcher.py",
      category: "networking",
      categoryName: "Network Security Projects",
      desc: "Packet capture and analysis utility designed to detect ARP poisoning attempts, ICMP floods, and map active local subnet topology.",
      github: "https://github.com/vijay._19",
      tools: ["Python", "Scapy", "Sockets", "IPRoute2"],
      logs: [
        "[*] Listening on network interface: eth0...",
        "[*] Promiscuous mode: ACTIVE",
        "[i] Capture stream running. Analyzing packets...",
        "[-] [WARNING] ARP spoofing attempt detected!",
        "   | Sender IP  : 192.168.1.42",
        "   | Sender MAC : 00:0C:29:XX:XX:XX (Conflict)",
        "[-] [WARNING] High frequency ICMP flood detected from 192.168.1.100",
        "[*] Generating HTML packet summary report..."
      ]
    },
    {
      id: 3,
      title: "vuln-range-setup",
      category: "labs",
      categoryName: "Cyber Security Labs",
      desc: "Local virtual lab environments orchestrated using Docker-compose to practice port scanning, privilege escalation, and firewall configurations.",
      github: "https://github.com/vijay._19",
      tools: ["Docker", "Docker-compose", "Kali Linux", "Iptables"],
      logs: [
        "[*] Deploying Virtual Vulnerability Lab...",
        "[*] Building container: target-daemon-db (Ubuntu 20.04)...",
        "[*] Deploying container: honeypot-node-http (Nginx)...",
        "[*] Setting routing table entries...",
        "[*] Hardening host interface using iptables filters...",
        "   | Block forwarding from guest interface",
        "   | Rate limit connections on port 22",
        "[+] Lab setup ready. Target reachable at 172.20.0.5."
      ]
    },
    {
      id: 4,
      title: "py-portscan.py",
      category: "tools",
      categoryName: "Python Security Tools",
      desc: "High-performance, multithreaded TCP port scanner with socket banner grabbing, vulnerability lookups, and JSON output exporter.",
      github: "https://github.com/vijay._19",
      tools: ["Python", "Sockets", "Threading", "JSON"],
      logs: [
        "[*] Target URL resolved: scanme.org (128.31.0.39)",
        "[*] Initiating multithreaded scan (Threads: 50)...",
        "[+] Port 22   [OPEN]  SSH-2.0-OpenSSH_9.2",
        "[+] Port 80   [OPEN]  Apache httpd 2.4.52",
        "[+] Port 443  [OPEN]  Secure Gateway Nginx",
        "[+] Port 8080 [OPEN]  Apache Tomcat 9.0",
        "[*] Scanning completed in 1.45 seconds.",
        "[*] Scan summary written to scan_report.json"
      ]
    }
  ];

  const filteredProjects = filter === "all" ? projects : projects.filter(p => p.category === filter);

  const startSimulator = async (project) => {
    if (isRunning) return;
    cyberAudio.playBoot();
    setActiveSim(project.id);
    setSimLogs([]);
    setIsRunning(true);

    for (let i = 0; i < project.logs.length; i++) {
      await new Promise(res => setTimeout(res, 500));
      setSimLogs(prev => [...prev, project.logs[i]]);
      cyberAudio.playKeyPress();
    }
    
    cyberAudio.playAccessGranted();
    setIsRunning(false);
  };

  const closeSimulator = () => {
    cyberAudio.playHover();
    setActiveSim(null);
    setSimLogs([]);
  };

  return (
    <section id="projects" className="py-20 border-t border-slate-900 bg-black/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        
        {/* Title */}
        <div className="text-center mb-12 space-y-2">
          <span className="font-mono text-xs text-[var(--accent-color)] uppercase tracking-widest font-semibold block">
            // Built Repositories
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-wide">
            PROJECT <span className="text-[var(--accent-color)]">SECURITY LABS</span>
          </h2>
          <div className="w-16 h-1 bg-[var(--accent-color)] mx-auto shadow-[0_0_5px_var(--accent-color)]" />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 font-mono text-xs select-none">
          {["all", "scripts", "networking", "labs", "tools"].map((category) => (
            <button
              key={category}
              onClick={() => {
                setFilter(category);
                cyberAudio.playHover();
              }}
              className={`px-4 py-2 rounded-lg cursor-pointer transition-all duration-200 uppercase tracking-widest ${
                filter === category
                  ? "bg-[var(--accent-color)] text-black font-bold shadow-[0_0_10px_rgba(var(--accent-color-rgb),0.3)]"
                  : "bg-white/5 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onMouseEnter={handleHover}
              className="glass-panel rounded-2xl overflow-hidden border border-slate-800 flex flex-col justify-between group transition-all duration-300 hover:border-[var(--accent-color)]/30 hover:shadow-[0_0_20px_rgba(var(--accent-color-rgb),0.05)] relative"
            >
              
              {/* Card Body */}
              <div className="p-6 sm:p-8 space-y-4">
                {/* Header Tag */}
                <div className="flex justify-between items-start font-mono">
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider">
                    {project.categoryName}
                  </span>
                  <div className="flex items-center gap-1 text-[var(--accent-color)] text-[10px] bg-[var(--accent-color)]/5 border border-[var(--accent-color)]/20 px-2 py-0.5 rounded uppercase font-semibold">
                    <Terminal className="w-3.5 h-3.5" />
                    Executable
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-lg sm:text-xl text-white tracking-wide">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-slate-400 text-xs sm:text-sm font-light leading-relaxed text-left">
                  {project.desc}
                </p>

                {/* Tools */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tools.map((t, idx) => (
                    <span 
                      key={idx} 
                      className="px-2 py-1 rounded bg-slate-900/60 border border-slate-950 font-mono text-[9px] text-slate-300 font-semibold"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="px-6 py-4 bg-slate-950/40 border-t border-slate-900/60 flex items-center justify-between gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-mono text-xs text-slate-400 hover:text-white transition-all"
                  onClick={() => cyberAudio.playHover()}
                >
                  <GithubIcon className="w-4 h-4" />
                  GitHub repo
                </a>

                <button
                  onClick={() => startSimulator(project)}
                  className="flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-widest uppercase bg-[var(--accent-color)]/10 text-[var(--accent-color)] border border-[var(--accent-color)]/30 px-3 py-1.5 rounded hover:bg-[var(--accent-color)] hover:text-black hover:shadow-[0_0_10px_rgba(var(--accent-color-rgb),0.3)] transition-all cursor-pointer select-none"
                >
                  <Play className="w-3 h-3" />
                  Run Script
                </button>
              </div>

              {/* Interactive Terminal Simulator Overlay */}
              {activeSim === project.id && (
                <div className="absolute inset-0 bg-black/95 z-20 flex flex-col font-mono text-[10px] p-4 text-left scanlines">
                  {/* Console Header */}
                  <div className="flex justify-between items-center border-b border-slate-900 pb-2 mb-2 select-none text-[8px] text-slate-500 uppercase tracking-widest">
                    <span>Shell Simulator // {project.title}</span>
                    <button
                      onClick={closeSimulator}
                      className="text-red-500 hover:text-red-400 flex items-center gap-1 cursor-pointer font-bold"
                    >
                      <RotateCcw className="w-2.5 h-2.5" /> Close
                    </button>
                  </div>

                  {/* Log stream output */}
                  <div className="flex-1 overflow-y-auto space-y-1 scrollbar-none text-[10px]">
                    {simLogs.map((log, index) => {
                      let style = "text-slate-300";
                      if (log.startsWith("[-]")) style = "text-red-400 font-semibold";
                      if (log.startsWith("[+]")) style = "text-emerald-400 font-semibold";
                      if (log.startsWith("[*]")) style = "text-cyan-400";
                      return (
                        <div key={index} className={style}>
                          {log}
                        </div>
                      );
                    })}
                    {isRunning && (
                      <div className="flex items-center text-cyan-400 animate-pulse">
                        <span>$ executing thread...</span>
                        <div className="w-1.5 h-3 bg-cyan-400 animate-terminal-cursor ml-1" />
                      </div>
                    )}
                  </div>
                </div>
              )}

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
