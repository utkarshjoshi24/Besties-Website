"use client";

import { motion } from "framer-motion";
import { Coffee, MapPin, Smile, MessageCircle, Heart, Compass } from "lucide-react";

const milestones = [
  {
    id: "milestone-1",
    year: "2018",
    title: "How We Met",
    description: "Accidentally sharing the same bench on the first day of college. We bonded instantly over our mutual confusion about the campus map.",
    icon: Coffee,
    offset: "-16px",
    color: "var(--color-primary)",
    bgGradient: "linear-gradient(135deg, rgba(255, 107, 107, 0.1) 0%, rgba(231, 122, 138, 0.1) 100%)",
  },
  {
    id: "milestone-2",
    year: "2019",
    title: "The 3 AM Chats",
    description: "Countless hours spent discussing life, goals, and sharing the weirdest memes on the internet. Coffee became our unofficial sponsor.",
    icon: MessageCircle,
    offset: "12px",
    color: "var(--color-secondary)",
    bgGradient: "linear-gradient(135deg, rgba(255, 225, 115, 0.15) 0%, rgba(253, 215, 59, 0.1) 100%)",
  },
  {
    id: "milestone-3",
    year: "2021",
    title: "The Great Road Trip",
    description: "Spontaneous drive to the hills. We missed three exits, survived on potato chips, and sang along to our playlist at the top of our lungs.",
    icon: Compass,
    offset: "-8px",
    color: "var(--color-tertiary)",
    bgGradient: "linear-gradient(135deg, rgba(156, 64, 80, 0.1) 0%, rgba(231, 122, 138, 0.1) 100%)",
  },
  {
    id: "milestone-4",
    year: "2023",
    title: "Always in My Corner",
    description: "Through jobs, moving cities, and life shifts, you've always been one call away. A constant reminder that home is a person, not a place.",
    icon: Heart,
    offset: "16px",
    color: "var(--color-primary)",
    bgGradient: "linear-gradient(135deg, rgba(255, 107, 107, 0.1) 0%, rgba(231, 122, 138, 0.1) 100%)",
  },
  {
    id: "milestone-5",
    year: "Present & Future",
    title: "Still Growing Together",
    description: "Growing older, a little wiser, but still the exact same two chaotic kids when we get together. Here's to endless more chapters!",
    icon: Smile,
    offset: "-12px",
    color: "var(--color-secondary)",
    bgGradient: "linear-gradient(135deg, rgba(255, 225, 115, 0.15) 0%, rgba(253, 215, 59, 0.1) 100%)",
  }
];

export default function Timeline() {
  return (
    <section 
      id="timeline-section"
      style={{
        padding: "80px 0",
        background: "var(--color-surface-container-low)",
        position: "relative",
        overflow: "hidden"
      }}
    >
      <div className="container" style={{ position: "relative" }}>
        
        {/* Section Header */}
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <span className="chip chip-sunset" style={{ marginBottom: "12px" }}>Nostalgia Lane</span>
          <h2 className="text-headline-lg" style={{ color: "var(--color-on-surface)" }}>
            Our Friendship Timeline
          </h2>
          <p className="text-body-md" style={{ color: "var(--color-on-surface-variant)", marginTop: "8px", maxWidth: "600px", marginLeft: "auto", marginRight: "auto" }}>
            A layered archive of our biggest milestones, adventures, and the small moments that made us who we are today.
          </p>
        </div>

        {/* Timeline body */}
        <div style={{
          position: "relative",
          maxWidth: "800px",
          margin: "0 auto",
          padding: "20px 0"
        }}>
          {/* Timeline Center Line */}
          <div style={{
            position: "absolute",
            left: "50%",
            top: "0",
            bottom: "0",
            width: "3px",
            background: "linear-gradient(to bottom, var(--color-primary-container) 0%, var(--color-secondary-container) 100%)",
            transform: "translateX(-50%)",
            borderRadius: "9999px",
            opacity: 0.5
          }} />

          {/* Cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
            {milestones.map((item, index) => {
              const isEven = index % 2 === 0;
              const Icon = item.icon;

              return (
                <div 
                  key={item.id}
                  style={{
                    display: "flex",
                    justifyContent: isEven ? "flex-start" : "flex-end",
                    alignItems: "center",
                    position: "relative",
                    width: "100%",
                  }}
                >
                  {/* Timeline Center Bullet Pin */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    style={{
                      position: "absolute",
                      left: "50%",
                      width: "24px",
                      height: "24px",
                      borderRadius: "50%",
                      backgroundColor: "#ffffff",
                      border: `4px solid ${item.color}`,
                      transform: "translateX(-50%)",
                      zIndex: 3,
                      boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.15)"
                    }}
                  />

                  {/* Card Container */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -50 : 50, y: 15 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ type: "spring", stiffness: 100, damping: 18, delay: 0.1 }}
                    className="glass-panel"
                    style={{
                      width: "calc(50% - 32px)",
                      marginLeft: isEven ? item.offset : "0",
                      marginRight: !isEven ? item.offset : "0",
                      background: "rgba(255, 255, 255, 0.8)",
                      border: "1px solid rgba(255, 255, 255, 0.6)",
                      boxShadow: "0px 15px 35px rgba(140, 112, 111, 0.08)",
                      padding: "24px",
                      borderRadius: "var(--radius-lg)"
                    }}
                  >
                    {/* Corner Tag Color-indicator */}
                    <div style={{
                      position: "absolute",
                      top: "24px",
                      right: "24px",
                      width: "42px",
                      height: "42px",
                      borderRadius: "var(--radius-sm)",
                      background: item.bgGradient,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: item.color
                    }}>
                      <Icon size={20} />
                    </div>

                    <div style={{
                      display: "inline-block",
                      padding: "4px 10px",
                      borderRadius: "var(--radius-sm)",
                      backgroundColor: "rgba(140, 112, 111, 0.08)",
                      color: "var(--color-outline)",
                      fontSize: "12px",
                      fontWeight: "700",
                      marginBottom: "12px"
                    }}>
                      {item.year}
                    </div>

                    <h3 className="text-headline-md" style={{ fontSize: "20px", color: "var(--color-on-surface)", marginBottom: "8px", paddingRight: "40px" }}>
                      {item.title}
                    </h3>

                    <p className="text-body-md" style={{ color: "var(--color-on-surface-variant)", fontSize: "14px", lineHeight: "1.6" }}>
                      {item.description}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
