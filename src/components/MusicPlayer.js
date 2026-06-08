"use client";

import { useState, useRef, useEffect } from "react";
import { Play, Pause, Music, Volume2, VolumeX, Upload, RotateCw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [trackName, setTrackName] = useState("Golden Hour Memories (Instrumental)");
  const [audioUrl, setAudioUrl] = useState("https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3");
  
  const audioRef = useRef(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
    }
  }, []);

  const handlePlayPause = (e) => {
    e.stopPropagation();
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => console.log("Audio play failed: ", err));
    }
  };

  const handleMuteToggle = (e) => {
    e.stopPropagation();
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleAudioUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setAudioUrl(url);
      setTrackName(file.name.replace(/\.[^/.]+$/, ""));
      setIsPlaying(false);
      
      // Auto play new upload
      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.load();
          audioRef.current.play()
            .then(() => setIsPlaying(true))
            .catch(err => console.log(err));
        }
      }, 100);
    }
  };

  return (
    <div style={{ position: "fixed", bottom: "24px", left: "24px", zIndex: 1000 }}>
      <audio ref={audioRef} src={audioUrl} loop />

      <motion.div
        className="glass-panel"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          padding: "10px 16px",
          borderRadius: "9999px",
          cursor: "pointer",
          background: "rgba(255, 255, 255, 0.75)",
          border: "1.5px solid rgba(255, 255, 255, 0.6)",
          boxShadow: "0px 12px 32px rgba(255, 107, 107, 0.15)",
        }}
        onClick={() => setIsExpanded(!isExpanded)}
        layout
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      >
        {/* Rotating Music Disc Icon */}
        <motion.div
          animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
          transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            background: "var(--gradient-sunset)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            flexShrink: 0,
            boxShadow: "0 4px 12px rgba(255, 107, 107, 0.3)",
          }}
        >
          <Music size={18} />
        </motion.div>

        {/* Expanded Controls */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                overflow: "hidden",
                whiteSpace: "nowrap",
              }}
              transition={{ duration: 0.2 }}
            >
              <div style={{ display: "flex", flexDirection: "column", maxWidth: "160px" }}>
                <span 
                  className="text-label-md" 
                  style={{ 
                    fontSize: "10px", 
                    color: "var(--color-outline)",
                    letterSpacing: "0.1em",
                    lineHeight: "1.1" 
                  }}
                >
                  PLAYING
                </span>
                <span 
                  style={{ 
                    fontFamily: "var(--font-body)", 
                    fontSize: "13px", 
                    fontWeight: "600",
                    color: "var(--color-on-surface)",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap"
                  }}
                >
                  {trackName}
                </span>
              </div>

              {/* Action Buttons */}
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }} onClick={e => e.stopPropagation()}>
                {/* Play/Pause Button */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handlePlayPause}
                  style={{
                    width: "30px",
                    height: "30px",
                    borderRadius: "50%",
                    border: "none",
                    background: "rgba(255, 255, 255, 0.9)",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    color: "var(--color-primary)",
                  }}
                >
                  {isPlaying ? <Pause size={14} fill="var(--color-primary)" /> : <Play size={14} fill="var(--color-primary)" />}
                </motion.button>

                {/* Mute Button */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleMuteToggle}
                  style={{
                    width: "30px",
                    height: "30px",
                    borderRadius: "50%",
                    border: "none",
                    background: "rgba(255, 255, 255, 0.9)",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    color: "var(--color-on-surface-variant)",
                  }}
                >
                  {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
                </motion.button>

                {/* Custom Track Uploader */}
                <motion.label
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    width: "30px",
                    height: "30px",
                    borderRadius: "50%",
                    border: "none",
                    background: "rgba(255, 255, 255, 0.9)",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    color: "var(--color-on-surface-variant)",
                  }}
                >
                  <Upload size={14} />
                  <input 
                    type="file" 
                    accept="audio/*" 
                    onChange={handleAudioUpload} 
                    style={{ display: "none" }} 
                  />
                </motion.label>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Small hint arrow when collapsed */}
        {!isExpanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ fontSize: "10px", color: "var(--color-outline)", marginLeft: "-2px" }}
          >
            <RotateCw size={10} style={{ animation: "spin 12s linear infinite" }} />
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
