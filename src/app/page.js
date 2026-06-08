"use client";

import { motion } from "framer-motion";
import { Sparkles, Heart } from "lucide-react";
import Hero from "@/components/Hero";
import Timeline from "@/components/Timeline";
import Scrapbook from "@/components/Scrapbook";
import Quiz from "@/components/Quiz";
import SurpriseBox from "@/components/SurpriseBox";
import MusicPlayer from "@/components/MusicPlayer";

export default function Home() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div style={{ minHeight: "100vh", position: "relative" }}>
      {/* Floating Header Navigation */}
      <header 
        style={{
          position: "fixed",
          top: "20px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 999,
          width: "calc(100% - 40px)",
          maxWidth: "760px",
        }}
      >
        <div 
          className="glass-panel"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 24px",
            borderRadius: "var(--radius-full)",
            background: "rgba(255, 255, 255, 0.75)",
            boxShadow: "0px 10px 30px rgba(140, 112, 111, 0.1)",
            border: "1.5px solid rgba(255, 255, 255, 0.6)"
          }}
        >
          {/* Logo */}
          <div 
            style={{ 
              display: "flex", 
              alignItems: "center", 
              gap: "6px", 
              cursor: "pointer" 
            }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <Heart size={18} fill="var(--color-primary)" color="var(--color-primary)" className="animate-pulse" />
            <span style={{ 
              fontFamily: "var(--font-display)", 
              fontWeight: "800", 
              fontSize: "16px",
              color: "var(--color-on-surface)",
              letterSpacing: "-0.01em"
            }}>
              GoldenHour.
            </span>
          </div>

          {/* Links */}
          <nav style={{ display: "flex", gap: "16px", alignItems: "center" }}>
            <span 
              onClick={() => scrollToSection("timeline-section")}
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "13px",
                fontWeight: "600",
                cursor: "pointer",
                color: "var(--color-on-surface-variant)"
              }}
              className="nav-link"
            >
              Story
            </span>
            <span 
              onClick={() => scrollToSection("scrapbook-canvas")}
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "13px",
                fontWeight: "600",
                cursor: "pointer",
                color: "var(--color-on-surface-variant)"
              }}
              className="nav-link"
            >
              Scrapbook
            </span>
            <span 
              onClick={() => scrollToSection("quiz-section")}
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "13px",
                fontWeight: "600",
                cursor: "pointer",
                color: "var(--color-on-surface-variant)"
              }}
              className="nav-link"
            >
              Quiz
            </span>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection("surprise-gift")}
              className="btn-primary"
              style={{
                padding: "8px 16px",
                fontSize: "12px",
                borderRadius: "var(--radius-full)"
              }}
            >
              <Sparkles size={12} fill="white" /> Surprise
            </motion.button>
          </nav>
        </div>
      </header>

      {/* Main Content Sections */}
      <main>
        {/* Hero Banner */}
        <Hero />

        {/* Milestone Timeline */}
        <Timeline />

        {/* Memory Board Scrapbook */}
        <Scrapbook />

        {/* BFF Trivia Quiz */}
        <Quiz />

        {/* Hidden Surprise Box */}
        <SurpriseBox />
      </main>

      {/* Footer */}
      <footer 
        style={{
          background: "var(--color-surface-container-highest)",
          padding: "60px 0 100px 0",
          textAlign: "center",
          borderTop: "1px solid rgba(140, 112, 111, 0.1)"
        }}
      >
        <div className="container" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <Heart size={20} fill="var(--color-primary)" color="var(--color-primary)" />
            <span style={{ fontFamily: "var(--font-display)", fontWeight: "800", fontSize: "20px" }}>
              GoldenHour.
            </span>
          </div>
          <p className="text-body-md" style={{ color: "var(--color-on-surface-variant)", maxWidth: "440px", fontSize: "14px" }}>
            Made with love for the late night deep talks, laughters, road trips, and an unbreakable bond that will last a lifetime. Happy Best Friend Day! 🌟
          </p>
          <span style={{ fontSize: "11px", color: "var(--color-outline)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
            © {new Date().getFullYear()} Utkarsh Joshi. All rights reserved.
          </span>
        </div>
      </footer>

      {/* Floating Music player widget */}
      <MusicPlayer />
    </div>
  );
}
