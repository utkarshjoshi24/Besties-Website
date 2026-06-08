"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Key, Gift, Upload, RefreshCw, Heart, Sparkles, Sliders, Type } from "lucide-react";
import { triggerSideConfetti } from "@/utils/confetti";

const letterTemplates = [
  {
    id: "template-1",
    label: "Warm & Nostalgic ☕",
    text: "No matter how busy life gets or how many miles separate us, you will always be the first person I want to share my news with. Thank you for being my constant anchor and for all the sunset talks that made us who we are today. Happy Best Friend Day! ❤️"
  },
  {
    id: "template-2",
    label: "Chaotic & Funny 🍕",
    text: "Honestly, I don't know how either of us survived this long without the other. Thanks for listening to my infinite loops of gossip, tolerating my chaotic 3 AM messages, and never letting me make questionable decisions alone. You are stuck with me forever! 😂"
  },
  {
    id: "template-3",
    label: "Deep & Emotional 🌟",
    text: "You've seen me at my absolute lowest and cheered for me at my highest. With you, I never have to wear a mask or pretend to be someone else. You're not just my best friend; you are family. I'm endlessly grateful for you and our beautiful bond."
  }
];

export default function SurpriseBox() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);
  
  // Custom Polaroid parameters
  const [uploadedImage, setUploadedImage] = useState(null);
  const [photoRotate, setPhotoRotate] = useState(0);
  const [photoScale, setPhotoScale] = useState(1);
  
  // Letter parameters
  const [customLetter, setCustomLetter] = useState(
    "To my absolute favorite human in the world...\n\nThank you for always being there, through the laughters and the cries. Here's a small memory to remind you of how much our friendship means to me! You are the family I got to choose."
  );
  const [showEditor, setShowEditor] = useState(true);

  const handleUnlockClick = () => {
    if (isUnlocking || isUnlocked) return;
    setIsUnlocking(true);
    
    // Play sound or wait for key animation
    setTimeout(() => {
      setIsUnlocked(true);
      setIsUnlocking(false);
      triggerSideConfetti(); // Large celebrate!
    }, 1200);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedImage(URL.createObjectURL(file));
    }
  };

  const selectTemplate = (text) => {
    setCustomLetter(text);
  };

  const resetSurprise = () => {
    setIsUnlocked(false);
    setUploadedImage(null);
    setPhotoRotate(0);
    setPhotoScale(1);
    setCustomLetter("To my absolute favorite human in the world...\n\nThank you for always being there, through the laughters and the cries. Here's a small memory to remind you of how much our friendship means to me! You are the family I got to choose.");
    setShowEditor(true);
  };

  return (
    <section 
      id="surprise-gift"
      style={{
        padding: "100px 0",
        background: "radial-gradient(circle at 30% 70%, rgba(255, 107, 107, 0.08) 0%, transparent 60%), var(--color-surface)",
        position: "relative",
        overflow: "hidden"
      }}
    >
      <div className="container" style={{ maxWidth: "800px" }}>
        
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "50px" }}>
          <span className="chip chip-sunset" style={{ marginBottom: "12px" }}>The Big Secret</span>
          <h2 className="text-headline-lg" style={{ color: "var(--color-on-surface)" }}>
            A Little Surprise For You
          </h2>
          <p className="text-body-md" style={{ color: "var(--color-on-surface-variant)", marginTop: "8px" }}>
            There's a secret locked envelope in this box. Interact with the key to unlock the golden box and customize your heartfelt gift card!
          </p>
        </div>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <AnimatePresence mode="wait">
            {!isUnlocked ? (
              /* LOCKED GIFT BOX SCREEN */
              <motion.div
                key="locked-gift"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8, y: -50 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="glass-panel"
                style={{
                  width: "100%",
                  maxWidth: "460px",
                  padding: "48px 32px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  background: "rgba(255, 255, 255, 0.75)",
                  border: "2px solid rgba(255, 255, 255, 0.6)",
                  boxShadow: "0px 30px 60px rgba(140, 112, 111, 0.18)"
                }}
              >
                {/* Gift Bow Graphic */}
                <motion.div
                  animate={isUnlocking ? { 
                    y: [0, -10, 5, -5, 0],
                    rotate: [0, -10, 10, -10, 0]
                  } : { 
                    y: [0, -6, 0] 
                  }}
                  transition={{ 
                    repeat: isUnlocking ? 0 : Infinity, 
                    duration: isUnlocking ? 1.2 : 4,
                    ease: "easeInOut" 
                  }}
                  style={{
                    width: "100px",
                    height: "100px",
                    borderRadius: "var(--radius-md)",
                    background: "var(--gradient-sunset)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    marginBottom: "24px",
                    boxShadow: "var(--shadow-lg)"
                  }}
                >
                  <Gift size={48} />
                </motion.div>

                <h3 className="text-headline-md" style={{ fontSize: "24px", color: "var(--color-on-surface)" }}>
                  Locked Memories Box
                </h3>
                <p className="text-body-md" style={{ color: "var(--color-on-surface-variant)", fontSize: "14px", marginTop: "8px", marginBottom: "32px" }}>
                  To open this, click the magic key below to unlock the box.
                </p>

                {/* Unlocking Key Button */}
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleUnlockClick}
                  disabled={isUnlocking}
                  className="btn-secondary"
                  style={{
                    padding: "16px 32px",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    cursor: "pointer"
                  }}
                >
                  <motion.div
                    animate={isUnlocking ? { rotate: 360 } : { rotate: 0 }}
                    transition={{ duration: 1.2, ease: "easeInOut" }}
                    style={{ display: "flex", alignItems: "center" }}
                  >
                    <Key size={18} />
                  </motion.div>
                  {isUnlocking ? "Unlocking Box..." : "Turn the Golden Key"}
                </motion.button>
              </motion.div>
            ) : (
              /* UNLOCKED SURPRISE PRESENTATION */
              <motion.div
                key="unlocked-surprise"
                initial={{ opacity: 0, scale: 0.95, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 100, damping: 15 }}
                style={{
                  width: "100%",
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                  gap: "28px"
                }}
              >
                {/* Left Side: Customize Form Controls */}
                {showEditor && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="glass-panel"
                    style={{
                      padding: "24px",
                      background: "rgba(255, 255, 255, 0.85)",
                      display: "flex",
                      flexDirection: "column",
                      gap: "20px"
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <h3 className="text-headline-md" style={{ fontSize: "20px", display: "flex", alignItems: "center", gap: "6px" }}>
                        <Sliders size={18} color="var(--color-primary)" /> Customize Gift
                      </h3>
                      <button 
                        onClick={resetSurprise} 
                        className="btn-ghost" 
                        style={{ padding: "6px 12px", fontSize: "11px", borderRadius: "var(--radius-sm)", borderColor: "transparent", background: "rgba(0,0,0,0.05)" }}
                      >
                        Reset Box
                      </button>
                    </div>

                    {/* Step 1: Upload Photo */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <label className="text-label-md" style={{ fontSize: "11px", color: "var(--color-outline)", display: "flex", alignItems: "center", gap: "4px" }}>
                        <Upload size={12} /> 1. Upload Bestfriend's Photo
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="input-tactile"
                      />
                    </div>

                    {/* Step 2: Scale/Rotation sliders (if photo is uploaded) */}
                    {uploadedImage && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        style={{ display: "flex", flexDirection: "column", gap: "12px", background: "rgba(140, 112, 111, 0.04)", padding: "12px", borderRadius: "var(--radius-sm)" }}
                      >
                        <span className="text-label-md" style={{ fontSize: "10px", color: "var(--color-outline)" }}>Image Positioning</span>
                        
                        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", fontFamily: "var(--font-body)", color: "var(--color-on-surface)" }}>
                            <span>Rotation Angle</span>
                            <span>{photoRotate}°</span>
                          </div>
                          <input
                            type="range"
                            min="-15"
                            max="15"
                            value={photoRotate}
                            onChange={(e) => setPhotoRotate(Number(e.target.value))}
                            style={{ accentColor: "var(--color-primary)", width: "100%" }}
                          />
                        </div>

                        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", fontFamily: "var(--font-body)", color: "var(--color-on-surface)" }}>
                            <span>Zoom Level</span>
                            <span>{photoScale}x</span>
                          </div>
                          <input
                            type="range"
                            min="1"
                            max="1.8"
                            step="0.05"
                            value={photoScale}
                            onChange={(e) => setPhotoScale(Number(e.target.value))}
                            style={{ accentColor: "var(--color-primary)", width: "100%" }}
                          />
                        </div>
                      </motion.div>
                    )}

                    {/* Step 3: Select Letter Template */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      <label className="text-label-md" style={{ fontSize: "11px", color: "var(--color-outline)", display: "flex", alignItems: "center", gap: "4px" }}>
                        <Type size={12} /> 2. Choose Letter Template
                      </label>
                      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                        {letterTemplates.map((t) => (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => selectTemplate(t.text)}
                            style={{
                              padding: "10px 14px",
                              borderRadius: "var(--radius-sm)",
                              border: "1.5px solid rgba(140, 112, 111, 0.15)",
                              background: "rgba(255, 255, 255, 0.6)",
                              fontSize: "13px",
                              fontFamily: "var(--font-body)",
                              fontWeight: "600",
                              textAlign: "left",
                              cursor: "pointer",
                              color: "var(--color-on-surface)",
                              transition: "all 0.2s"
                            }}
                            onMouseEnter={(e) => { e.target.style.borderColor = "var(--color-primary)"; e.target.style.background = "var(--color-surface-container-lowest)"; }}
                            onMouseLeave={(e) => { e.target.style.borderColor = "rgba(140, 112, 111, 0.15)"; e.target.style.background = "rgba(255, 255, 255, 0.6)"; }}
                          >
                            {t.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Step 4: Write Custom Letter */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <label className="text-label-md" style={{ fontSize: "11px", color: "var(--color-outline)" }}>Or write a fully custom letter:</label>
                      <textarea
                        value={customLetter}
                        onChange={(e) => setCustomLetter(e.target.value)}
                        className="textarea-tactile"
                        rows={4}
                        placeholder="Write your custom letter..."
                      />
                    </div>

                    <button
                      onClick={() => setShowEditor(false)}
                      className="btn-primary"
                      style={{ padding: "12px", fontSize: "13px", width: "100%" }}
                    >
                      Preview Full Greeting Card ➡️
                    </button>
                  </motion.div>
                )}

                {/* Right Side: The Gorgeous 3D Polaroid & Greeting Card */}
                <motion.div
                  layout
                  className="glass-panel"
                  style={{
                    gridColumn: showEditor ? "auto" : "1 / -1",
                    margin: showEditor ? "0" : "0 auto",
                    maxWidth: showEditor ? "100%" : "440px",
                    background: "#ffffff",
                    border: "1px solid rgba(140,112,111,0.15)",
                    padding: "24px 24px 32px 24px",
                    boxShadow: "0px 20px 50px rgba(140, 112, 111, 0.15)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "24px",
                    position: "relative"
                  }}
                >
                  {/* Polaroid Tape decoration */}
                  <div style={{
                    position: "absolute",
                    top: "-12px",
                    width: "100px",
                    height: "24px",
                    backgroundColor: "rgba(255, 107, 107, 0.25)",
                    backdropFilter: "blur(2px)",
                    transform: "rotate(-2deg)",
                    zIndex: 5
                  }} />

                  {/* 1. Polaroid Photo Frame */}
                  <div style={{
                    width: "280px",
                    height: "300px",
                    backgroundColor: "#fef8f4",
                    padding: "16px 16px 28px 16px",
                    borderRadius: "4px",
                    boxShadow: "0px 10px 25px rgba(0,0,0,0.06)",
                    border: "1px solid rgba(140,112,111,0.08)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "14px"
                  }}>
                    {/* Photo area */}
                    <div style={{
                      width: "100%",
                      height: "210px",
                      borderRadius: "2px",
                      backgroundColor: "var(--color-surface-container-high)",
                      overflow: "hidden",
                      position: "relative",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "inset 0 4px 10px rgba(0,0,0,0.04)",
                      border: "1px solid rgba(0,0,0,0.03)"
                    }}>
                      {uploadedImage ? (
                        <motion.img
                          src={uploadedImage}
                          alt="Bestfriend"
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover"
                          }}
                          animate={{
                            rotate: photoRotate,
                            scale: photoScale
                          }}
                          transition={{ type: "spring", stiffness: 150, damping: 18 }}
                        />
                      ) : (
                        <div style={{
                          textAlign: "center",
                          padding: "20px",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: "8px",
                          color: "var(--color-outline)",
                          fontFamily: "var(--font-body)"
                        }}>
                          <Upload size={28} />
                          <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.05em", textTransform: "uppercase" }}>
                            Upload Friend's Photo
                          </span>
                          <span style={{ fontSize: "11px", color: "var(--color-outline-variant)" }}>
                            (Choose a file on the left)
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Polaroid handwritten title */}
                    <span style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "18px",
                      fontWeight: "700",
                      color: "#3e2f2e",
                      textAlign: "center",
                      transform: "rotate(-1deg)"
                    }}>
                      My Favorite Person 🌟
                    </span>
                  </div>

                  {/* 2. Handwritten Greeting card underneath */}
                  <div style={{
                    width: "100%",
                    maxWidth: "360px",
                    background: "rgba(255, 249, 245, 0.9)",
                    borderRadius: "var(--radius-md)",
                    padding: "20px 24px",
                    border: "1.5px dashed var(--color-outline-variant)",
                    boxShadow: "inset 0 2px 8px rgba(140, 112, 111, 0.03)",
                    position: "relative"
                  }}>
                    {/* Visual paper lines */}
                    <div style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      backgroundImage: "linear-gradient(rgba(140, 112, 111, 0.05) 1px, transparent 1px)",
                      backgroundSize: "100% 28px",
                      pointerEvents: "none"
                    }} />

                    {/* Heart watermark in corner */}
                    <div style={{ position: "absolute", bottom: "12px", right: "12px", opacity: 0.1, color: "var(--color-primary)" }}>
                      <Heart size={48} fill="var(--color-primary)" />
                    </div>

                    <p style={{
                      fontFamily: "Georgia, serif",
                      fontSize: "14px",
                      lineHeight: "1.8",
                      fontStyle: "italic",
                      color: "var(--color-on-surface-variant)",
                      whiteSpace: "pre-line",
                      position: "relative",
                      zIndex: 1
                    }}>
                      {customLetter}
                    </p>
                  </div>

                  {/* Back to editing toggle */}
                  {!showEditor && (
                    <button
                      onClick={() => setShowEditor(true)}
                      className="btn-ghost"
                      style={{ fontSize: "13px", display: "flex", alignItems: "center", gap: "6px", width: "100%", justifyContent: "center" }}
                    >
                      <RefreshCw size={14} /> Back to Customizer
                    </button>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
