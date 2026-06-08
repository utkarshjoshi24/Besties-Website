"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import { Sparkles, ArrowDown, Heart } from "lucide-react";
import { useState, useRef } from "react";

export default function Hero() {
  const cardRef = useRef(null);
  
  // Motion values for the 3D Polaroid tilt effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  // Transform motion values to rotation degrees
  const rotateX = useTransform(y, [-150, 150], [15, -15]);
  const rotateY = useTransform(x, [-150, 150], [-15, 15]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section 
      style={{
        position: "relative",
        padding: "120px 0 80px 0",
        background: "radial-gradient(circle at 70% 20%, rgba(255, 107, 107, 0.1) 0%, transparent 60%)",
        overflow: "hidden"
      }}
    >
      {/* Visual background grid */}
      <div className="bg-grid" />

      {/* Floating Confetti Badges (Modern Tactile details) */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        style={{ position: "absolute", top: "15%", left: "8%", zIndex: 1 }}
      >
        <span className="chip chip-sunset">✨ Best Friends Forever</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.5 }}
        style={{ position: "absolute", bottom: "18%", left: "15%", zIndex: 1 }}
      >
        <span className="chip chip-golden">🍦 Bubble Tea Partners</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 1 }}
        style={{ position: "absolute", top: "25%", right: "12%", zIndex: 1 }}
      >
        <span className="chip chip-tertiary">🗺️ Partner In Crime</span>
      </motion.div>

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "var(--space-lg)",
          alignItems: "center"
        }}>
          {/* Left Column: Heading and description */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ display: "flex", flexDirection: "column", gap: "var(--space-md)" }}
          >
            <h1 className="text-display-lg" style={{ color: "var(--color-on-background)" }}>
              Golden Hour <br />
              <span style={{ 
                background: "var(--gradient-sunset)", 
                WebkitBackgroundClip: "text", 
                WebkitTextFillColor: "transparent" 
              }}>
                & Warm Hugs
              </span>
            </h1>

            <p className="text-body-lg" style={{ color: "var(--color-on-surface-variant)", maxWidth: "540px" }}>
              A celebration of late-night deep talks, silly inside jokes, spontaneous road trips, and a friendship that glows brighter than a golden sunset.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginTop: "12px" }}>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary"
                onClick={() => scrollToSection("surprise-gift")}
                id="btn-hero-surprise"
              >
                <Heart size={18} fill="white" />
                Open Secret Gift
              </motion.button>

              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-ghost"
                onClick={() => scrollToSection("scrapbook-canvas")}
                id="btn-hero-scrapbook"
              >
                Explore Scrapbook
              </motion.button>
            </div>
          </motion.div>

          {/* Right Column: 3D interactive Polaroid */}
          <div style={{ display: "flex", justifyContent: "center", perspective: "1000px" }}>
            <motion.div
              ref={cardRef}
              style={{
                width: "320px",
                height: "400px",
                backgroundColor: "#ffffff",
                padding: "20px 20px 32px 20px",
                borderRadius: "var(--radius-default)",
                boxShadow: "0px 30px 60px rgba(140, 112, 111, 0.18), 0px 4px 10px rgba(0,0,0,0.02)",
                border: "1px solid rgba(140, 112, 111, 0.1)",
                display: "flex",
                flexDirection: "column",
                cursor: "pointer",
                rotateX: rotateX,
                rotateY: rotateY,
                transformStyle: "preserve-3d",
              }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              initial={{ opacity: 0, rotate: -4, scale: 0.9 }}
              animate={{ opacity: 1, rotate: -3, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              {/* Polaroid Tape */}
              <div style={{
                position: "absolute",
                top: "-15px",
                left: "calc(50% - 60px)",
                width: "120px",
                height: "30px",
                backgroundColor: "rgba(253, 215, 59, 0.55)",
                backdropFilter: "blur(2px)",
                transform: "rotate(2deg)",
                boxShadow: "0 2px 4px rgba(0,0,0,0.03)",
                zIndex: 5
              }} />

              {/* Photo Area with dynamic sunset gradient */}
              <div style={{
                width: "100%",
                flex: 1,
                borderRadius: "var(--radius-sm)",
                background: "var(--gradient-sunset)",
                position: "relative",
                overflow: "hidden",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "inset 0 4px 20px rgba(0,0,0,0.15)"
              }}>
                {/* Overlay sun illustration */}
                <motion.div
                  animate={{ scale: [0.95, 1.05, 0.95] }}
                  transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                  style={{
                    width: "100px",
                    height: "100px",
                    borderRadius: "50%",
                    backgroundColor: "#fdd73b",
                    boxShadow: "0 0 40px #fdd73b",
                    opacity: 0.8
                  }}
                />

                <div style={{
                  position: "absolute",
                  bottom: "16px",
                  display: "flex",
                  gap: "6px"
                }}>
                  <Sparkles size={16} color="white" className="animate-pulse" />
                  <Sparkles size={12} color="white" className="animate-pulse" style={{ animationDelay: "0.5s" }} />
                </div>
              </div>

              {/* Polaroid Caption */}
              <div style={{
                marginTop: "24px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "4px"
              }}>
                <span style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "22px",
                  fontWeight: "700",
                  color: "#3e2f2e",
                  transform: "rotate(-1deg)"
                }}>
                  Day 1 Outing
                </span>
                <span style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "12px",
                  color: "var(--color-outline)",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em"
                }}>
                  ✨ The Beginning of Everything ✨
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{ 
          display: "flex", 
          justifyContent: "center", 
          marginTop: "60px",
          cursor: "pointer"
        }}
        onClick={() => scrollToSection("timeline-section")}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "6px",
              color: "var(--color-outline)",
              fontSize: "12px",
              fontWeight: "600",
              letterSpacing: "0.05em"
            }}
          >
            <span>LEARN OUR STORY</span>
            <ArrowDown size={16} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
