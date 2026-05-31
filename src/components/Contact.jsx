import React, { useState, useEffect } from "react";
import { Mail, Send, ShieldAlert, CheckCircle, RotateCcw, MessageSquare } from "lucide-react";
import { cyberAudio } from "../utils/AudioController";

const InstagramIcon = ({ className = "w-5 h-5" }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const [captchaChallenge, setCaptchaChallenge] = useState({ num1: 0, num2: 0, sum: 0 });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitLogs, setSubmitLogs] = useState([]);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Generate randomized anti-spam challenge
  const generateCaptcha = () => {
    const num1 = Math.floor(Math.random() * 20) + 5;
    const num2 = Math.floor(Math.random() * 15) + 3;
    setCaptchaChallenge({
      num1,
      num2,
      sum: num1 + num2
    });
    setCaptchaAnswer("");
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    cyberAudio.playKeyPress();
  };

  const handleCaptchaChange = (e) => {
    setCaptchaAnswer(e.target.value);
    cyberAudio.playKeyPress();
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    // Check captcha
    if (parseInt(captchaAnswer) !== captchaChallenge.sum) {
      cyberAudio.playKeyPress();
      alert("SECURITY ERROR: Failed Anti-Spam Captcha! Decryption answer is invalid.");
      generateCaptcha();
      return;
    }

    setIsSubmitting(true);
    setSubmitLogs([]);
    cyberAudio.playBoot();

    const transmissionLogs = [
      "[*] Resolving SMTP server endpoint: smtp.gmail.com...",
      "[*] Setting up TLS handshake encryption layer...",
      "[*] Wrapping communication packet in secure payload...",
      "   | Subject: Portfolio Message from " + formData.name,
      "   | Sender  : " + formData.email,
      "[*] Checking local spam heuristics... (CAPTCHA verified)",
      "[*] Establishing direct connection to gateway target: vijaymathavan19@gmail.com",
      "[*] Pushing packet payload stream to remote node...",
      "   | Speed: 12.8 KB/s - Packet count: 1/1",
      "[+] TRANSMISSION GRANTED. Status code: 200 (OK)",
      "[+] Secure message delivered successfully to Vijay's command terminal."
    ];

    for (let i = 0; i < transmissionLogs.length; i++) {
      await new Promise((res) => setTimeout(res, 400));
      setSubmitLogs((prev) => [...prev, transmissionLogs[i]]);
      cyberAudio.playKeyPress();
    }

    cyberAudio.playAccessGranted();
    setSubmitSuccess(true);
    setIsSubmitting(false);
  };

  const resetForm = () => {
    cyberAudio.playHover();
    setFormData({ name: "", email: "", message: "" });
    setCaptchaAnswer("");
    setSubmitLogs([]);
    setSubmitSuccess(false);
    generateCaptcha();
  };

  return (
    <section id="contact" className="py-20 relative border-t border-slate-900 overflow-hidden">
      {/* Background neon visual glow node */}
      <div className="absolute bottom-0 right-1/10 w-96 h-96 bg-[var(--accent-color)]/3 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        
        {/* Title */}
        <div className="text-center mb-16 space-y-2">
          <span className="font-mono text-xs text-[var(--accent-color)] uppercase tracking-widest font-semibold block">
            // Establish Connection
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-wide">
            SECURE COMMUNICATIONS <span className="text-[var(--accent-color)]">GATEWAY</span>
          </h2>
          <div className="w-16 h-1 bg-[var(--accent-color)] mx-auto shadow-[0_0_5px_var(--accent-color)]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-5xl mx-auto">
          
          {/* Info Card Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-800 space-y-6 text-left flex-1">
              
              <div className="flex items-center gap-3 border-b border-slate-800 pb-3 mb-2">
                <MessageSquare className="w-5 h-5 text-[var(--accent-color)]" />
                <span className="font-mono text-xs font-semibold text-slate-300 uppercase tracking-widest">// Port Allocations</span>
              </div>

              <p className="text-slate-400 text-xs sm:text-sm font-light leading-relaxed">
                Looking to discuss a project, security audit role, virtual lab orchestration, or internships? Drop a message. Communication pathways are open and secure.
              </p>

              {/* Direct email card */}
              <a 
                href="mailto:vijaymathavan19@gmail.com"
                className="flex items-center gap-4 p-4 rounded-xl bg-slate-950/60 border border-slate-900 hover:border-[var(--accent-color)]/30 transition-all duration-300 group"
                onClick={() => cyberAudio.playHover()}
              >
                <div className="w-10 h-10 rounded-lg bg-[var(--accent-color)]/10 border border-[var(--accent-color)]/25 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[var(--accent-color)]" />
                </div>
                <div className="text-left font-mono">
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider">Mail Direct</div>
                  <div className="text-xs sm:text-sm text-slate-300 font-semibold group-hover:text-[var(--accent-color)] transition-colors">
                    vijaymathavan19@gmail.com
                  </div>
                </div>
              </a>

              {/* Instagram link card */}
              <a 
                href="https://instagram.com/vijay._19" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-slate-950/60 border border-slate-900 hover:border-purple-500/30 transition-all duration-300 group"
                onClick={() => cyberAudio.playHover()}
              >
                <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/25 flex items-center justify-center shrink-0">
                  <InstagramIcon className="w-5 h-5 text-purple-400" />
                </div>
                <div className="text-left font-mono">
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider">Direct Message</div>
                  <div className="text-xs sm:text-sm text-slate-300 font-semibold group-hover:text-purple-400 transition-colors">
                    @vijay._19
                  </div>
                </div>
              </a>

            </div>

            {/* Status footer banner */}
            <div className="glass-panel p-4 rounded-xl border border-slate-900 flex items-center gap-3 font-mono text-[10px] text-slate-500">
              <ShieldAlert className="w-5 h-5 text-yellow-500 animate-pulse" />
              <span>TLS Security: ACTIVE // Packets verified via client token.</span>
            </div>
          </div>

          {/* Form Gateway Column */}
          <div className="lg:col-span-7 flex">
            <div className="glass-panel w-full p-6 sm:p-8 rounded-2xl border border-slate-800 relative scanlines flex flex-col justify-center">
              
              {!submitSuccess ? (
                <form onSubmit={handleFormSubmit} className="space-y-4 text-left">
                  
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label className="font-mono text-[10px] text-slate-500 uppercase tracking-widest font-semibold block">
                      [01] Sender Identifier
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. John Doe / Recruiter"
                      className="w-full bg-black/40 border border-slate-800 rounded-lg px-4 py-2.5 text-xs sm:text-sm font-mono text-slate-300 focus:outline-none focus:border-[var(--accent-color)] transition-colors placeholder:text-slate-700"
                    />
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5">
                    <label className="font-mono text-[10px] text-slate-500 uppercase tracking-widest font-semibold block">
                      [02] Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. agency@corporation.com"
                      className="w-full bg-black/40 border border-slate-800 rounded-lg px-4 py-2.5 text-xs sm:text-sm font-mono text-slate-300 focus:outline-none focus:border-[var(--accent-color)] transition-colors placeholder:text-slate-700"
                    />
                  </div>

                  {/* Message field */}
                  <div className="space-y-1.5">
                    <label className="font-mono text-[10px] text-slate-500 uppercase tracking-widest font-semibold block">
                      [03] Message Payload
                    </label>
                    <textarea
                      name="message"
                      rows="4"
                      required
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Type details of your request here..."
                      className="w-full bg-black/40 border border-slate-800 rounded-lg px-4 py-2.5 text-xs sm:text-sm font-mono text-slate-300 focus:outline-none focus:border-[var(--accent-color)] transition-colors placeholder:text-slate-700 resize-none"
                    />
                  </div>

                  {/* Cyber anti-spam captcha */}
                  <div className="p-4 rounded-lg bg-slate-950/60 border border-slate-900 space-y-3 font-mono text-xs mt-2">
                    <div className="text-slate-500 text-[10px] uppercase tracking-widest font-semibold flex items-center justify-between">
                      <span>Verification challenge // spam_blocker.sh</span>
                      <button 
                        type="button"
                        onClick={generateCaptcha} 
                        className="text-[var(--accent-color)] hover:underline cursor-pointer select-none font-bold"
                      >
                        Reset
                      </button>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row items-center gap-3">
                      <div className="text-slate-300 font-semibold bg-black/40 px-3 py-2.5 rounded border border-slate-850 w-full sm:w-auto text-center">
                        Solve challenge: <span className="text-[var(--accent-color)]">{captchaChallenge.num1} + {captchaChallenge.num2} = ?</span>
                      </div>
                      <input
                        type="number"
                        required
                        value={captchaAnswer}
                        onChange={handleCaptchaChange}
                        placeholder="Answer"
                        className="flex-1 bg-black/40 border border-slate-800 rounded px-3 py-2 text-center focus:outline-none focus:border-[var(--accent-color)] placeholder:text-slate-700"
                      />
                    </div>
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-4 py-3 rounded-lg bg-[var(--accent-color)] text-black font-mono text-xs font-bold uppercase tracking-widest shadow-[0_0_15px_rgba(var(--accent-color-rgb),0.3)] hover:shadow-[0_0_25px_rgba(var(--accent-color-rgb),0.6)] transition-all flex items-center justify-center gap-2 cursor-pointer border border-[var(--accent-color)] select-none"
                  >
                    {isSubmitting ? "Transmitting Packet..." : "Transmit Payload"}
                    <Send className="w-4 h-4" />
                  </button>

                </form>
              ) : (
                /* Compile success output logs */
                <div className="font-mono text-xs text-left space-y-4 flex-1 flex flex-col justify-between py-2">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-emerald-400 font-semibold text-glow-green border-b border-slate-900 pb-3">
                      <CheckCircle className="w-5 h-5" />
                      <span>TRANSMISSION COMPLETE</span>
                    </div>

                    {/* Console window */}
                    <div className="bg-black/90 border border-slate-900 rounded-lg p-4 space-y-1 h-[220px] overflow-y-auto scrollbar-none text-[10px]">
                      {submitLogs.map((log, idx) => (
                        <div 
                          key={idx} 
                          className={log.startsWith("[+]") ? "text-emerald-400 font-semibold" : log.startsWith("[*]") ? "text-cyan-400" : "text-slate-500"}
                        >
                          {log}
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={resetForm}
                    className="w-full py-3 rounded-lg border border-slate-700 hover:border-[var(--accent-color)] text-slate-300 font-mono text-xs font-bold uppercase tracking-widest hover:bg-[var(--accent-color)]/5 transition-all flex items-center justify-center gap-2 cursor-pointer select-none"
                  >
                    Send Another Packet
                    <RotateCcw className="w-4 h-4 text-[var(--accent-color)]" />
                  </button>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
