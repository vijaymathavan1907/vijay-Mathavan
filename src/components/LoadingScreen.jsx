import React, { useState, useEffect } from "react";
import { Shield, Terminal } from "lucide-react";
import { cyberAudio } from "../utils/AudioController";

const LoadingScreen = ({ onFinished }) => {
  const [progress, setProgress] = useState(0);
  const [activeLog, setActiveLog] = useState("");
  
  const bootLogs = [
    { text: "[*] Booting Antigravity security kernel v3.5...", threshold: 0 },
    { text: "[*] Allocating buffer segments (32768 sectors)...", threshold: 12 },
    { text: "[*] Initializing local virtual networks (10.0.1.0/24)...", threshold: 25 },
    { text: "[*] Loading active firewall rules (iptables-restore)...", threshold: 42 },
    { text: "[*] Resolving operator profile credentials (vijaymathavan.dev)...", threshold: 60 },
    { text: "[*] Verifying secure handshake protocol keys...", threshold: 78 },
    { text: "[+] Security clearance granted. Boot complete.", threshold: 92 },
  ];

  useEffect(() => {
    // Play boot audio sweep
    setTimeout(() => {
      cyberAudio.playBoot();
    }, 150);

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.floor(Math.random() * 8) + 2;
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(onFinished, 600);
          return 100;
        }
        return next;
      });
    }, 120);

    return () => clearInterval(interval);
  }, [onFinished]);

  // Update active logs corresponding to progress
  useEffect(() => {
    const currentLog = bootLogs
      .filter((log) => progress >= log.threshold)
      .slice(-1)[0];
    
    if (currentLog && currentLog.text !== activeLog) {
      setActiveLog(currentLog.text);
      cyberAudio.playKeyPress();
    }
  }, [progress, activeLog]);

  return (
    <div className="fixed inset-0 z-50 bg-[#030305] flex items-center justify-center flex-col p-6 scanlines">
      {/* HUD central shield widget */}
      <div className="relative w-28 h-28 mb-8 flex items-center justify-center">
        {/* Rotating outer ring */}
        <div className="absolute inset-0 rounded-full border-2 border-dashed border-[var(--accent-color)]/25 animate-[spin_20s_linear_infinite]" />
        
        {/* Inner shield icon */}
        <div className="w-16 h-16 rounded-2xl bg-[var(--accent-color)]/10 border border-[var(--accent-color)]/30 flex items-center justify-center animate-pulse">
          <Shield className="w-8 h-8 text-[var(--accent-color)]" />
        </div>
      </div>

      {/* Progress metrics and text logs */}
      <div className="w-full max-w-sm space-y-4 text-center font-mono">
        <div className="flex justify-between items-center text-[10px] text-slate-500 uppercase tracking-widest font-semibold">
          <span className="flex items-center gap-1">
            <Terminal className="w-3.5 h-3.5" /> SYSTEM_DECOMPILING
          </span>
          <span className="text-[var(--accent-color)] text-glow-blue">{progress}%</span>
        </div>

        {/* Loading track bar */}
        <div className="h-1.5 w-full bg-slate-900 border border-slate-950 rounded overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-[var(--accent-color)] to-purple-500 rounded transition-all duration-100 ease-out shadow-[0_0_8px_var(--accent-color)]"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Live log prints */}
        <div className="text-[10px] text-slate-400 font-light select-none h-6 text-center leading-relaxed truncate">
          {activeLog}
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
