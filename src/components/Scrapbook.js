"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Plus, Trash2, Camera, Tag, Heart, Sparkles, Smile, Star, Palette, RefreshCw } from "lucide-react";

export default function Scrapbook() {
  const canvasRef = useRef(null);
  const [items, setItems] = useState([
    {
      id: "demo-note-1",
      type: "note",
      x: 100,
      y: 80,
      text: "Double-click me to delete! Or drag me around to design our scrapbook 🎨",
      bgColor: "#ffb2bb",
      rotation: -6,
    },
    {
      id: "demo-sticker-1",
      type: "sticker",
      x: 350,
      y: 40,
      iconType: "heart",
      rotation: 12,
    },
    {
      id: "demo-sticker-2",
      type: "sticker",
      x: 580,
      y: 180,
      iconType: "sparkles",
      rotation: -10,
    },
    {
      id: "demo-note-2",
      type: "note",
      x: 420,
      y: 220,
      text: "Golden Hour vibe check: passed! 🌅☕✨",
      bgColor: "#ffe173",
      rotation: 8,
    }
  ]);

  // Form states
  const [noteText, setNoteText] = useState("");
  const [noteColor, setNoteColor] = useState("#ffb2bb");
  const [photoCaption, setPhotoCaption] = useState("");
  const [photoFile, setPhotoFile] = useState(null);
  const [showAddMenu, setShowAddMenu] = useState(null); // 'note' | 'photo' | 'sticker' | null

  // Spawn dynamic elements
  const addNote = (e) => {
    e.preventDefault();
    if (!noteText.trim()) return;

    const newItem = {
      id: `note-${Date.now()}`,
      type: "note",
      x: Math.random() * 100 + 50,
      y: Math.random() * 100 + 50,
      text: noteText,
      bgColor: noteColor,
      rotation: Math.random() * 20 - 10,
    };

    setItems([...items, newItem]);
    setNoteText("");
    setShowAddMenu(null);
  };

  const addSticker = (type) => {
    const newItem = {
      id: `sticker-${Date.now()}`,
      type: "sticker",
      x: Math.random() * 200 + 100,
      y: Math.random() * 100 + 50,
      iconType: type,
      rotation: Math.random() * 30 - 15,
    };

    setItems([...items, newItem]);
    setShowAddMenu(null);
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhotoFile(URL.createObjectURL(file));
    }
  };

  const addPhoto = (e) => {
    e.preventDefault();
    if (!photoFile) return;

    const newItem = {
      id: `photo-${Date.now()}`,
      type: "photo",
      x: Math.random() * 150 + 80,
      y: Math.random() * 80 + 40,
      imageUrl: photoFile,
      text: photoCaption || "Untitled Memory",
      rotation: Math.random() * 16 - 8,
    };

    setItems([...items, newItem]);
    setPhotoFile(null);
    setPhotoCaption("");
    setShowAddMenu(null);
  };

  const removeItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  // Sticker icon lookup
  const renderStickerIcon = (type) => {
    switch (type) {
      case "heart": return <Heart size={36} fill="#ff6b6b" color="#ff6b6b" />;
      case "star": return <Star size={36} fill="#ffe173" color="#fdd73b" />;
      case "sparkles": return <Sparkles size={36} fill="#e77a8a" color="#e77a8a" />;
      case "smile": return <Smile size={36} fill="#e8c426" color="#ffe173" />;
      default: return <Heart size={36} />;
    }
  };

  return (
    <section 
      id="scrapbook-canvas"
      style={{
        padding: "80px 0",
        background: "var(--color-surface)",
        position: "relative",
        overflow: "hidden"
      }}
    >
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <span className="chip chip-golden" style={{ marginBottom: "12px" }}>Interactive Canvas</span>
          <h2 className="text-headline-lg" style={{ color: "var(--color-on-surface)" }}>
            Our Memory Board
          </h2>
          <p className="text-body-md" style={{ color: "var(--color-on-surface-variant)", marginTop: "8px", maxWidth: "600px", marginLeft: "auto", marginRight: "auto" }}>
            Design your own visual layout! Click options below to add photos, stickers, and notes, then drag them around to craft our digital scrapbook. Double-click any item to delete it.
          </p>
        </div>

        {/* Toolbar Controls */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "12px",
          marginBottom: "24px",
          flexWrap: "wrap"
        }}>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-ghost"
            style={{ borderRadius: "var(--radius-full)", display: "flex", alignItems: "center", gap: "8px", fontSize: "14px" }}
            onClick={() => setShowAddMenu(showAddMenu === "note" ? null : "note")}
          >
            <Palette size={16} /> Add Custom Note
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-ghost"
            style={{ borderRadius: "var(--radius-full)", display: "flex", alignItems: "center", gap: "8px", fontSize: "14px" }}
            onClick={() => setShowAddMenu(showAddMenu === "sticker" ? null : "sticker")}
          >
            <Tag size={16} /> Stick a Badge
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-ghost"
            style={{ borderRadius: "var(--radius-full)", display: "flex", alignItems: "center", gap: "8px", fontSize: "14px" }}
            onClick={() => setShowAddMenu(showAddMenu === "photo" ? null : "photo")}
          >
            <Camera size={16} /> Pin a Polaroid
          </motion.button>
        </div>

        {/* Floating Forms */}
        <div style={{ maxWidth: "500px", margin: "0 auto 30px auto" }}>
          {showAddMenu === "note" && (
            <motion.form
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={addNote}
              className="glass-panel"
              style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "12px" }}
            >
              <h4 className="text-headline-md" style={{ fontSize: "18px" }}>Write a Sticky Note</h4>
              <textarea
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="What's on your mind? Write a note..."
                className="textarea-tactile"
                rows={3}
                required
              />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", gap: "8px" }}>
                  {["#ffb2bb", "#ffe173", "#ffdad8", "#ffb3b0"].map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setNoteColor(color)}
                      style={{
                        width: "28px",
                        height: "28px",
                        borderRadius: "50%",
                        border: noteColor === color ? "2px solid var(--color-on-surface)" : "1.5px solid rgba(0,0,0,0.1)",
                        backgroundColor: color,
                        cursor: "pointer"
                      }}
                    />
                  ))}
                </div>
                <button type="submit" className="btn-primary" style={{ padding: "8px 16px", fontSize: "13px" }}>
                  <Plus size={14} /> Add Note
                </button>
              </div>
            </motion.form>
          )}

          {showAddMenu === "sticker" && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-panel"
              style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "12px" }}
            >
              <h4 className="text-headline-md" style={{ fontSize: "18px" }}>Choose a Sticker</h4>
              <div style={{ display: "flex", justifyContent: "space-around", padding: "10px 0" }}>
                {["heart", "star", "sparkles", "smile"].map((sticker) => (
                  <motion.button
                    key={sticker}
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    whileTap={{ scale: 0.9 }}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      padding: "8px"
                    }}
                    onClick={() => addSticker(sticker)}
                  >
                    {renderStickerIcon(sticker)}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {showAddMenu === "photo" && (
            <motion.form
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={addPhoto}
              className="glass-panel"
              style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "12px" }}
            >
              <h4 className="text-headline-md" style={{ fontSize: "18px" }}>Pin a Polaroid</h4>
              
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label className="text-label-md" style={{ fontSize: "11px", color: "var(--color-outline)" }}>Memory Photo</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="input-tactile"
                  required
                />
              </div>

              {photoFile && (
                <div style={{ display: "flex", justifyContent: "center", margin: "10px 0" }}>
                  <img src={photoFile} alt="Preview" style={{ maxHeight: "120px", borderRadius: "8px", border: "2px solid white" }} />
                </div>
              )}

              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label className="text-label-md" style={{ fontSize: "11px", color: "var(--color-outline)" }}>Caption</label>
                <input
                  type="text"
                  value={photoCaption}
                  onChange={(e) => setPhotoCaption(e.target.value)}
                  placeholder="e.g. Hiking trip laughing together"
                  className="input-tactile"
                />
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "4px" }}>
                <button type="submit" className="btn-primary" style={{ padding: "8px 16px", fontSize: "13px" }} disabled={!photoFile}>
                  <Plus size={14} /> Add Polaroid
                </button>
              </div>
            </motion.form>
          )}
        </div>

        {/* Scrapbook Canvas Area */}
        <div
          ref={canvasRef}
          className="glass-panel"
          style={{
            height: "500px",
            width: "100%",
            maxWidth: "1000px",
            margin: "0 auto",
            backgroundColor: "#fffdfb",
            border: "2px dashed var(--color-outline-variant)",
            borderRadius: "var(--radius-lg)",
            overflow: "hidden",
            position: "relative",
            boxShadow: "inset 0px 4px 20px rgba(88, 65, 64, 0.04)"
          }}
        >
          {/* Subtle Canvas Cork/Blueprint Grid lines */}
          <div 
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              backgroundImage: "radial-gradient(#e0bfbd 1px, transparent 1px)",
              backgroundSize: "20px 20px",
              opacity: 0.35,
              pointerEvents: "none"
            }} 
          />

          {items.length === 0 && (
            <div style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              textAlign: "center",
              color: "var(--color-outline)",
              fontFamily: "var(--font-body)"
            }}>
              <p>Your scrapbook is empty. Add notes or photos above!</p>
            </div>
          )}

          {/* Render Items */}
          {items.map((item) => (
            <motion.div
              key={item.id}
              drag
              dragConstraints={canvasRef}
              dragElastic={0.05}
              dragMomentum={false}
              whileDrag={{ scale: 1.05, zIndex: 10, boxShadow: "0px 15px 30px rgba(0,0,0,0.15)" }}
              onDoubleClick={() => removeItem(item.id)}
              style={{
                position: "absolute",
                left: item.x,
                top: item.y,
                cursor: "grab",
                rotate: item.rotation,
                zIndex: 2,
                userSelect: "none"
              }}
            >
              {/* Type: Sticky Note */}
              {item.type === "note" && (
                <div
                  style={{
                    width: "180px",
                    padding: "16px",
                    backgroundColor: item.bgColor,
                    color: "#221b00",
                    boxShadow: "0px 8px 16px rgba(88, 65, 64, 0.12)",
                    borderRadius: "2px",
                    fontFamily: "var(--font-body)",
                    fontSize: "14px",
                    fontWeight: "500",
                    borderLeft: "4px solid rgba(0,0,0,0.15)",
                    position: "relative"
                  }}
                >
                  <p style={{ wordBreak: "break-word", lineHeight: "1.4" }}>{item.text}</p>
                  <div style={{ position: "absolute", top: "0", left: "50%", width: "40px", height: "12px", background: "rgba(255,255,255,0.4)", transform: "translateX(-50%) rotate(-2deg)" }} />
                </div>
              )}

              {/* Type: Sticker */}
              {item.type === "sticker" && (
                <div style={{ padding: "8px" }}>
                  {renderStickerIcon(item.iconType)}
                </div>
              )}

              {/* Type: Polaroid Photo */}
              {item.type === "photo" && (
                <div
                  style={{
                    width: "160px",
                    backgroundColor: "#ffffff",
                    padding: "10px 10px 20px 10px",
                    boxShadow: "0px 10px 20px rgba(88, 65, 64, 0.15)",
                    border: "1px solid rgba(0,0,0,0.06)",
                    borderRadius: "4px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "8px"
                  }}
                >
                  <div style={{ position: "absolute", top: "-10px", width: "40px", height: "15px", background: "rgba(253, 215, 59, 0.6)", transform: "rotate(4deg)" }} />
                  <img
                    src={item.imageUrl}
                    alt={item.text}
                    style={{
                      width: "140px",
                      height: "140px",
                      objectFit: "cover",
                      borderRadius: "2px"
                    }}
                    draggable="false"
                  />
                  <span style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "13px",
                    fontWeight: "700",
                    color: "#3e2f2e",
                    textAlign: "center",
                    display: "block",
                    width: "100%",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap"
                  }}>
                    {item.text}
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
