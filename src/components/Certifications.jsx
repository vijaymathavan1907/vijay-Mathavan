import React, { useState } from "react";
import { Award, Target, Calendar, CheckCircle2, AlertCircle, X, ShieldAlert } from "lucide-react";
import { cyberAudio } from "../utils/AudioController";

const Certifications = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  const handleHover = () => {
    cyberAudio.playHover();
  };

  const certifications = [
    {
      id: 1,
      name: "CompTIA Security+",
      issuer: "CompTIA",
      status: "In Progress (Target Q3 2026)",
      isActive: false,
      code: "SY0-701",
      icon: <Award className="w-8 h-8 text-cyan-400" />,
      desc: "Foundational cybersecurity certificate validating baseline security skills, incident response framework, network security architectures, and compliance models.",
      focus: ["Infrastructure Security", "Cryptographic Protocols", "Threat Vector Auditing", "Risk Management"]
    },
    {
      id: 2,
      name: "eLearnSecurity Junior Penetration Tester (eJPT)",
      issuer: "INE / eLearnSecurity",
      status: "Target (Planned Q1 2027)",
      isActive: false,
      code: "eJPTv2",
      icon: <Target className="w-8 h-8 text-purple-400" />,
      desc: "A 100% practical entry-level penetration testing exam demonstrating host reconnaissance, network enumeration, system exploitation vectors, and basic web app security testing.",
      focus: ["TCP/IP Analysis", "Nmap Enumeration", "Metasploit Exploitation", "Web App Vulnerabilities"]
    },
    {
      id: 3,
      name: "Certified Ethical Hacker (CEH)",
      issuer: "EC-Council",
      status: "Target (Planned Q4 2027)",
      isActive: false,
      code: "CEHv12",
      icon: <ShieldAlert className="w-8 h-8 text-emerald-400" />,
      desc: "Comprehensive ethical hacker training covering system penetration procedures, vulnerability scanning, wireless security, cloud defense architecture, and threat mitigation models.",
      focus: ["Footprinting & Recon", "System Hacking", "Social Engineering", "Cloud Computing Security"]
    },
    {
      id: 4,
      name: "Offensive Security Certified Professional (OSCP)",
      issuer: "OffSec",
      status: "Target (Planned Graduation Horizon 2029)",
      isActive: false,
      code: "PEN-200",
      icon: <Target className="w-8 h-8 text-red-500 animate-pulse" />,
      desc: "The gold-standard practical pentesting credential validating advanced host enumeration, buffer overflow exploits, Active Directory attacks, and reporting capabilities.",
      focus: ["Active Directory Attacks", "Bypassing Antivirus", "Custom Exploit Dev", "Privilege Escalation"]
    }
  ];

  const openCertDetails = (cert) => {
    cyberAudio.playAccessGranted();
    setSelectedCert(cert);
  };

  const closeCertDetails = () => {
    cyberAudio.playHover();
    setSelectedCert(null);
  };

  return (
    <section id="certifications" className="py-20 relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        
        {/* Title */}
        <div className="text-center mb-16 space-y-2">
          <span className="font-mono text-xs text-[var(--accent-color)] uppercase tracking-widest font-semibold block">
            // Qualifications & Milestones
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-wide">
            CERTIFICATIONS & <span className="text-[var(--accent-color)]">ACHIEVEMENTS</span>
          </h2>
          <div className="w-16 h-1 bg-[var(--accent-color)] mx-auto shadow-[0_0_5px_var(--accent-color)]" />
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              onClick={() => openCertDetails(cert)}
              onMouseEnter={handleHover}
              className="glass-panel p-6 rounded-2xl border border-slate-900 flex flex-col justify-between items-center text-center cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--accent-color)]/25 group hover:shadow-[0_0_15px_rgba(var(--accent-color-rgb),0.05)]"
            >
              
              {/* Badge Circular Container */}
              <div className="w-16 h-16 rounded-full bg-slate-950/60 border border-slate-800 flex items-center justify-center mb-6 group-hover:border-[var(--accent-color)]/30 group-hover:scale-105 transition-all relative">
                <div className="absolute inset-0 rounded-full border border-dashed border-[var(--accent-color)]/0 group-hover:border-[var(--accent-color)]/20 group-hover:animate-[spin_20s_linear_infinite]" />
                {cert.icon}
              </div>

              {/* Specs */}
              <div className="space-y-2 mb-6">
                <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest font-semibold">
                  {cert.issuer} // {cert.code}
                </span>
                <h3 className="font-display font-bold text-sm text-slate-200 tracking-wide line-clamp-1 group-hover:text-[var(--accent-color)] transition-colors">
                  {cert.name}
                </h3>
              </div>

              {/* Status footer */}
              <div className="w-full pt-3 border-t border-slate-900 flex items-center justify-center gap-1.5 font-mono text-[10px]">
                {cert.isActive ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <AlertCircle className="w-3.5 h-3.5 text-yellow-400 animate-pulse" />
                )}
                <span className={cert.isActive ? "text-emerald-400 font-semibold" : "text-yellow-400 font-medium"}>
                  {cert.status.split(" ")[0] + " " + cert.status.split(" ")[1]}
                </span>
              </div>

            </div>
          ))}
        </div>

        {/* Modal Certificate Viewer */}
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm select-text">
            <div className="glass-panel w-full max-w-lg rounded-2xl border border-slate-800 overflow-hidden shadow-2xl relative scanlines bg-black/95">
              
              {/* Close Button */}
              <button
                onClick={closeCertDetails}
                className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-white/5 cursor-pointer transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Content body */}
              <div className="p-6 sm:p-8 space-y-6 text-left">
                {/* Issuer detail */}
                <div className="space-y-1 font-mono text-[10px] text-slate-500">
                  <div>ISSUER: {selectedCert.issuer}</div>
                  <div>REFERENCE_CODE: {selectedCert.code}</div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-extrabold text-xl text-white tracking-wide">
                    {selectedCert.name}
                  </h3>
                  <div className="flex items-center gap-2 font-mono text-xs text-yellow-400">
                    <Calendar className="w-4 h-4" />
                    <span>{selectedCert.status}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed">
                  {selectedCert.desc}
                </p>

                {/* Core focus zones */}
                <div className="space-y-3">
                  <h4 className="font-mono text-xs text-slate-400 uppercase tracking-widest font-semibold">// Exam Objectives Profile</h4>
                  <div className="grid grid-cols-2 gap-2 font-mono text-[10px]">
                    {selectedCert.focus.map((objective, oIdx) => (
                      <div key={oIdx} className="flex items-center gap-2 text-slate-400 bg-slate-950/60 border border-slate-900 px-3 py-1.5 rounded">
                        <div className="w-1 h-1 rounded-full bg-[var(--accent-color)]" />
                        <span>{objective}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="px-6 py-4 bg-slate-950/40 border-t border-slate-900 flex justify-end">
                <button
                  onClick={closeCertDetails}
                  className="px-4 py-2 bg-[var(--accent-color)] text-black font-mono font-bold text-xs uppercase tracking-widest rounded-lg hover:shadow-[0_0_15px_rgba(var(--accent-color-rgb),0.4)] transition-all cursor-pointer"
                >
                  Acknowledge
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default Certifications;
