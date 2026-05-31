import React, { useState, useEffect, useRef } from "react";
import { cyberAudio } from "../utils/AudioController";

const CyberTerminal = () => {
  const [history, setHistory] = useState([
    { text: "Initializing cyber-defense node...", type: "system" },
    { text: "Establishing secure shell connection to vijaymathavan.dev...", type: "system" },
    { text: "Connection established. Welcome, operator.", type: "success" },
    { text: "Type 'help' to list available command parameters.", type: "prompt" },
  ]);
  const [input, setInput] = useState("");
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isHacking, setIsHacking] = useState(false);
  const terminalEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    scrollToBottom();
  }, [history]);

  const scrollToBottom = () => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const focusInput = () => {
    inputRef.current?.focus();
  };

  // Keyboard navigation for command history
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      executeCommand();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const newIndex = historyIndex + 1;
      if (newIndex < cmdHistory.length) {
        setHistoryIndex(newIndex);
        setInput(cmdHistory[cmdHistory.length - 1 - newIndex]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const newIndex = historyIndex - 1;
      if (newIndex >= 0) {
        setHistoryIndex(newIndex);
        setInput(cmdHistory[cmdHistory.length - 1 - newIndex]);
      } else {
        setHistoryIndex(-1);
        setInput("");
      }
    }
  };

  const handleInputChange = (e) => {
    setInput(e.target.value);
    cyberAudio.playKeyPress(); // play typing tick sound
  };

  const executeCommand = () => {
    const trimmedInput = input.trim();
    if (!trimmedInput) return;

    // Add to prompt history
    const newHistory = [...history, { text: `vijay@srm-security-node:~$ ${trimmedInput}`, type: "command" }];
    const lowerCmd = trimmedInput.toLowerCase();

    // Track execution history
    setCmdHistory((prev) => [...prev, trimmedInput]);
    setHistoryIndex(-1);
    setInput("");

    if (lowerCmd === "clear") {
      setHistory([]);
      return;
    }

    if (lowerCmd === "hack") {
      triggerHackAnimation(newHistory);
      return;
    }

    // Process other commands
    const response = getCommandOutput(lowerCmd);
    setHistory([...newHistory, ...response]);
    cyberAudio.playKeyPress();
  };

  const triggerHackAnimation = async (currentHistory) => {
    setIsHacking(true);
    cyberAudio.playScan();
    
    let tempHistory = [...currentHistory];
    setHistory([...tempHistory, { text: "[*] Initializing reconnaissance scans...", type: "system" }]);

    const stages = [
      { text: "[+] IP target: 127.0.0.1 (Localhost Override)", delay: 400, type: "system" },
      { text: "[*] Port scanning active services... (nmap -sV -T4)", delay: 800, type: "system" },
      { text: "   | Port 22/tcp  [OPEN]  OpenSSH 9.2", delay: 1000, type: "info" },
      { text: "   | Port 80/tcp  [OPEN]  Nginx HTTP server", delay: 1200, type: "info" },
      { text: "   | Port 443/tcp [OPEN]  SSL Secured Gateway", delay: 1400, type: "info" },
      { text: "[*] Checking for vulnerabilities in system libraries...", delay: 2000, type: "warning" },
      { text: "[!] WARNING: Outdated SSH daemon detected! (CVE-2024-6387)", delay: 2300, type: "warning" },
      { text: "[*] Attempting RCE buffer overflow exploit vector...", delay: 2800, type: "system" },
      { text: "[*] Sending payload: \\x41\\x41\\x41\\x41\\x90\\x90\\x90\\x90\\xeb\\x1f...", delay: 3200, type: "info" },
      { text: "[+] EXPLOIT SENT. Establishing reverse shell connection...", delay: 3800, type: "success" },
      { text: "[+] SHELL ACTIVE: UID=0 (root) GID=0 (root)", delay: 4300, type: "success" },
      { text: "[+] ROOT ACCESS GRANTED. Node fully compromised.", delay: 4600, type: "success" },
    ];

    for (let i = 0; i < stages.length; i++) {
      await new Promise((res) => setTimeout(res, stages[i].delay - (i > 0 ? stages[i - 1].delay : 0)));
      tempHistory = [...tempHistory, { text: stages[i].text, type: stages[i].type }];
      setHistory(tempHistory);
      
      if (stages[i].type === "success") {
        cyberAudio.playAccessGranted();
      } else {
        cyberAudio.playKeyPress();
      }
    }
    
    setIsHacking(false);
  };

  const getCommandOutput = (cmd) => {
    switch (cmd) {
      case "help":
        return [
          { text: "Available commands:", type: "info" },
          { text: "  about      - Display professional profile parameters", type: "info" },
          { text: "  skills     - Output cybersecurity, tools, and dev skills", type: "info" },
          { text: "  projects   - Showcase development & pentesting logs", type: "info" },
          { text: "  education  - Detail SRM IST academic coordinates", type: "info" },
          { text: "  neofetch   - Display custom Linux configuration summary", type: "info" },
          { text: "  hack       - Simulate cyber penetration testing sequence", type: "info" },
          { text: "  contact    - Print social & communication lines", type: "info" },
          { text: "  clear      - Empty console screen", type: "info" },
        ];
      case "about":
        return [
          { text: "SYSTEM PROFILE: VIJAY MATHAVAN", type: "success" },
          { text: "Degree: B.Tech Computer Science & Engineering (Cyber Security)", type: "info" },
          { text: "SRM Institute of Science and Technology (2025 - 2029)", type: "info" },
          { text: "---", type: "system" },
          { text: "Highly passionate cybersecurity learner with hands-on labs in", type: "info" },
          { text: "ethical hacking, Linux system automation, network analysis, and", type: "info" },
          { text: "vulnerability auditing. Deeply committed to understanding advanced", type: "info" },
          { text: "exploit structures, secure coding architectures, and defense models.", type: "info" },
        ];
      case "skills":
        return [
          { text: "SKILLS DECK:", type: "success" },
          { text: "Programming   : Python, C, C++, Java, Bash scripting", type: "info" },
          { text: "CyberSecurity : Ethical Hacking, Network Auditing, OSINT, Pentesting", type: "info" },
          { text: "Tools         : Kali Linux, Wireshark, Nmap, Burp Suite, Metasploit, Git", type: "info" },
        ];
      case "projects":
        return [
          { text: "PROJECT DIRECTORY:", type: "success" },
          { text: "1. Linux Automation Scripts - Custom bash tools for system audit", type: "info" },
          { text: "2. Network Security Labs   - Sniffing and active traffic logs", type: "info" },
          { text: "3. Python Security Tools   - Port scanners & file integrity checker", type: "info" },
          { text: "Type 'projects' in main website or click cards for source repositories.", type: "prompt" },
        ];
      case "education":
        return [
          { text: "ACADEMIC TIMELINE:", type: "success" },
          { text: "Institution : SRM Institute of Science and Technology, Chennai, India", type: "info" },
          { text: "Department  : B.Tech Computer Science and Engineering (Cyber Security)", type: "info" },
          { text: "Span        : 2025 - 2029", type: "info" },
          { text: "Status      : Active Student", type: "info" },
        ];
      case "contact":
        return [
          { text: "COMMUNICATIONS PORTAL:", type: "success" },
          { text: "Email     : vijaymathavan19@gmail.com", type: "info" },
          { text: "Instagram : @vijay._19", type: "info" },
          { text: "Coordinates: Tamil Nadu, India", type: "info" },
        ];
      case "neofetch":
        return [
          { text: "      .---.       vijay@srm-security-node", type: "success" },
          { text: "     /     \\      -----------------------", type: "info" },
          { text: "     \\.@-@./      OS: Kali GNU/Linux Rolling x86_64", type: "info" },
          { text: "     /`\\_/`\\      Host: SRM Virtual Security Lab V1", type: "info" },
          { text: "    //  _  \\\\     Kernel: 6.6.15-kali-amd64", type: "info" },
          { text: "   | \\     / |    Uptime: 2 days, 4 hours", type: "info" },
          { text: "  /\\  `---'  /\\   Shell: zsh 5.9", type: "info" },
          { text: "  \\_/`-----'\\_/   Target: Ethical Hacker / Security Engineer", type: "info" },
          { text: "                  Accent Color: Neon Accent Matrix", type: "success" },
        ];
      default:
        return [
          { text: `bash: command not found: ${cmd}. Type 'help' to review directory functions.`, type: "error" }
        ];
    }
  };

  return (
    <div 
      className="glass-panel w-full max-w-4xl mx-auto rounded-lg overflow-hidden border border-slate-800 shadow-2xl flex flex-col h-[400px] text-xs font-mono scanlines bg-black/85 transition-all duration-300 hover:border-cyan-500/40"
      onClick={focusInput}
    >
      {/* Terminal Title Bar */}
      <div className="bg-slate-900 px-4 py-2 flex items-center justify-between border-b border-slate-800 select-none">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500 cursor-pointer" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80 hover:bg-yellow-500 cursor-pointer" />
          <div className="w-3 h-3 rounded-full bg-green-500/80 hover:bg-green-500 cursor-pointer" />
        </div>
        <div className="text-[10px] text-slate-500 font-semibold tracking-wider uppercase font-sans">
          vijay@srm-sec-node: ~ (zsh)
        </div>
        <div className="w-12" />
      </div>

      {/* Terminal Output */}
      <div className="flex-1 p-4 overflow-y-auto space-y-1 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
        {history.map((line, index) => (
          <div key={index} className="leading-5">
            {line.type === "command" && (
              <span className="text-cyan-400 font-semibold">{line.text}</span>
            )}
            {line.type === "system" && (
              <span className="text-slate-500">{line.text}</span>
            )}
            {line.type === "success" && (
              <span className="text-emerald-400 font-semibold text-glow-green">{line.text}</span>
            )}
            {line.type === "info" && (
              <span className="text-slate-300">{line.text}</span>
            )}
            {line.type === "warning" && (
              <span className="text-yellow-400 font-medium">{line.text}</span>
            )}
            {line.type === "error" && (
              <span className="text-red-500 font-semibold">{line.text}</span>
            )}
            {line.type === "prompt" && (
              <span className="text-purple-400">{line.text}</span>
            )}
          </div>
        ))}
        {isHacking && (
          <div className="flex items-center text-emerald-400 animate-pulse">
            <span className="mr-1">[*] Executing exploit code...</span>
            <div className="w-1.5 h-3 bg-emerald-400 animate-terminal-cursor" />
          </div>
        )}
        <div ref={terminalEndRef} />
      </div>

      {/* Terminal Input Prompt */}
      <div className="p-3 border-t border-slate-900 bg-black/40 flex items-center select-text">
        <span className="text-cyan-400 font-bold mr-2">vijay@srm-security-node:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          disabled={isHacking}
          className="flex-1 bg-transparent border-none outline-none text-slate-100 font-mono caret-transparent focus:ring-0 focus:border-none p-0 select-text"
          placeholder={isHacking ? "Exploit sequence running..." : "Type 'help'..."}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
        />
        {/* Custom Caret */}
        {!isHacking && (
          <div 
            className="w-2 h-4 animate-terminal-cursor border-b-2"
            style={{ 
              transform: `translateX(-${(input.length - (inputRef.current?.selectionStart || input.length)) * 7.2}px)`,
              marginLeft: input.length > 0 ? "-100%" : "0"
            }}
          />
        )}
      </div>
    </div>
  );
};

export default CyberTerminal;
