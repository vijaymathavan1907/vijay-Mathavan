import React, { useEffect, useRef } from "react";

const MatrixBg = ({ colorPreset = "blue", density = 0.95 }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationFrameId;

    // Set canvas dimensions
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Character set: Binary, Hex, and Cyber symbols
    const chars = "0101010101ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789☠☣☢⚙⚡⛓🔒🔓💻📡🔌#$@%&*".split("");

    const fontSize = 14;
    let columns = Math.floor(canvas.width / fontSize);

    // Initial drops y-coordinates
    let drops = Array(columns).fill(1).map(() => Math.random() * -100);
    // Speed variations for column parallax effect
    let speeds = Array(columns).fill(1).map(() => 1 + Math.random() * 2);

    // Mouse coordinates to track hover highlights
    let mouse = { x: -1000, y: -1000 };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    // Color definitions based on preset
    const getColors = () => {
      switch (colorPreset) {
        case "green":
          return {
            text: "rgba(57, 255, 20, 0.15)",
            head: "rgba(180, 255, 150, 0.9)",
            hover: "rgba(57, 255, 20, 0.8)",
          };
        case "purple":
          return {
            text: "rgba(189, 0, 255, 0.15)",
            head: "rgba(230, 180, 255, 0.9)",
            hover: "rgba(189, 0, 255, 0.8)",
          };
        case "blue":
        default:
          return {
            text: "rgba(0, 240, 255, 0.15)",
            head: "rgba(180, 245, 255, 0.9)",
            hover: "rgba(0, 240, 255, 0.8)",
          };
      }
    };

    // Animation Loop
    const draw = () => {
      // Semi-transparent fade background to create tail effect
      ctx.fillStyle = "rgba(3, 3, 5, 0.08)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const colors = getColors();

      // Update columns if canvas size changes
      const currentColumns = Math.floor(canvas.width / fontSize);
      if (currentColumns !== columns) {
        columns = currentColumns;
        drops = Array(columns).fill(1).map(() => Math.random() * -100);
        speeds = Array(columns).fill(1).map(() => 1 + Math.random() * 2);
      }

      // Draw character drops
      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Skip drawing some drops if density is lowered
        if (Math.random() > density) continue;

        // Distance from mouse to draw highlights
        const dx = x - mouse.x;
        const dy = y - mouse.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 120) {
          // Highlight near mouse
          ctx.fillStyle = colors.hover;
          ctx.shadowBlur = 8;
          ctx.shadowColor = colors.hover;
        } else if (drops[i] < 0 || Math.random() > 0.98) {
          // Head of drop is bright white/light-color
          ctx.fillStyle = colors.head;
          ctx.shadowBlur = 5;
          ctx.shadowColor = colors.head;
        } else {
          // Default fading stream
          ctx.fillStyle = colors.text;
          ctx.shadowBlur = 0;
        }

        ctx.font = `bold ${fontSize}px monospace`;
        ctx.fillText(text, x, y);

        // Reset shadow
        ctx.shadowBlur = 0;

        // Fall velocity
        drops[i] += speeds[i] * 0.4;

        // Reset drop to top if offscreen
        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = -5;
          speeds[i] = 1 + Math.random() * 2;
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [colorPreset, density]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-40 transition-opacity duration-1000"
    />
  );
};

export default MatrixBg;
