"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, CheckCircle, XCircle, Award, RotateCcw } from "lucide-react";
import { triggerConfettiBurst } from "@/utils/confetti";

const quizQuestions = [
  {
    question: "What is my absolute go-to comfort food / beverage?",
    options: [
      "Super spicy ramen 🍜",
      "Extra sweet boba milk tea 🧋",
      "Double cheese loaded pizza 🍕",
      "A single slice of burnt toast 🍞"
    ],
    correctAnswer: 1, // Boba milk tea
    funFact: "You know I would swap water for boba tea if I could! 🧋✨"
  },
  {
    question: "If I won a million dollars tomorrow, what is the first thing I would do?",
    options: [
      "Buy a quiet cabin in the remote woods 🌲",
      "Book a round-the-world trip with you immediately ✈️",
      "Invest it all in crypto and lose it in 10 minutes 📉",
      "Sleep for 24 hours straight to process the shock 💤"
    ],
    correctAnswer: 1, // Trip with you
    funFact: "Duh! Adventures are only fun when we go together! 🌍❤️"
  },
  {
    question: "What is my most chaotic daily habit?",
    options: [
      "Starting 10 books at once and finishing none 📚",
      "Sending 20 mini voice notes instead of one text 🎙️",
      "Losing my house keys every single hour 🔑",
      "Staying up until 4 AM scrolling wholesome dog videos 🐕"
    ],
    correctAnswer: 1, // Voice notes
    funFact: "Listening to my daily podcasts (voice notes) is your second job. 😂"
  },
  {
    question: "What is our official signature best friend activity?",
    options: [
      "Debating the meaning of life at 2:00 AM 🌌",
      "Planning elaborate vacations we never actually book 🗺️",
      "Forgetting why we opened the fridge and just staring 🧀",
      "All of the above (and we are proud of it!) 💖"
    ],
    correctAnswer: 3, // All of the above
    funFact: "We are an elite combination of deep, lazy, and highly chaotic! 🎉"
  }
];

export default function Quiz() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const handleOptionSelect = (idx) => {
    if (isAnswered) return;
    setSelectedOpt(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOpt === null || isAnswered) return;
    
    const isCorrect = selectedOpt === quizQuestions[currentIdx].correctAnswer;
    if (isCorrect) {
      setScore(prev => prev + 1);
      triggerConfettiBurst(); // Celebrate right answers!
    }
    
    setIsAnswered(true);
  };

  const handleNextQuestion = () => {
    const nextIdx = currentIdx + 1;
    if (nextIdx < quizQuestions.length) {
      setCurrentIdx(nextIdx);
      setSelectedOpt(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
  };

  const getRankBadge = () => {
    const ratio = score / quizQuestions.length;
    if (ratio === 1) return { title: "Soulmates Forever 💖", text: "You know me better than I know myself!" };
    if (ratio >= 0.5) return { title: "Partners in Crime 🍕", text: "We are almost in perfect sync. Time for another coffee date!" };
    return { title: "Spaghetti Bond 🍝", text: "We need to catch up more! Let's schedule a 3 AM chat asap." };
  };

  return (
    <section 
      id="quiz-section"
      style={{
        padding: "80px 0",
        background: "var(--color-surface-container-high)",
        position: "relative",
        overflow: "hidden"
      }}
    >
      <div className="container" style={{ maxWidth: "680px" }}>
        
        {/* Section Header */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <span className="chip chip-tertiary" style={{ marginBottom: "12px" }}>Friendship Meter</span>
          <h2 className="text-headline-lg" style={{ color: "var(--color-on-surface)", fontSize: "36px" }}>
            The BFF Trivia Challenge
          </h2>
          <p className="text-body-md" style={{ color: "var(--color-on-surface-variant)", marginTop: "8px" }}>
            Answer these questions to test if you're officially a certified soulmate or just another contact in my phone!
          </p>
        </div>

        {/* Quiz Canvas */}
        <div className="glass-panel" style={{ background: "rgba(255, 255, 255, 0.9)", padding: "32px", borderRadius: "var(--radius-lg)" }}>
          <AnimatePresence mode="wait">
            {!isFinished ? (
              <motion.div
                key={`q-${currentIdx}`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                {/* Progress bar */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                  <span className="text-label-md" style={{ color: "var(--color-outline)", fontSize: "12px" }}>
                    QUESTION {currentIdx + 1} OF {quizQuestions.length}
                  </span>
                  <div style={{
                    width: "120px",
                    height: "6px",
                    backgroundColor: "var(--color-surface-container-highest)",
                    borderRadius: "99px",
                    overflow: "hidden"
                  }}>
                    <div style={{
                      width: `${((currentIdx + 1) / quizQuestions.length) * 100}%`,
                      height: "100%",
                      background: "var(--gradient-sunset)",
                      transition: "width 0.3s ease"
                    }} />
                  </div>
                </div>

                {/* Question */}
                <h3 className="text-headline-md" style={{ fontSize: "22px", color: "var(--color-on-surface)", marginBottom: "24px" }}>
                  {quizQuestions[currentIdx].question}
                </h3>

                {/* Options List */}
                <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "24px" }}>
                  {quizQuestions[currentIdx].options.map((opt, oIdx) => {
                    let optBg = "rgba(255, 255, 255, 0.6)";
                    let optBorder = "1.5px solid rgba(140, 112, 111, 0.15)";
                    let optIcon = null;

                    if (selectedOpt === oIdx && !isAnswered) {
                      optBg = "var(--color-surface-container-highest)";
                      optBorder = "2px solid var(--color-primary)";
                    } else if (isAnswered) {
                      const isCorrect = oIdx === quizQuestions[currentIdx].correctAnswer;
                      const isSelected = oIdx === selectedOpt;
                      
                      if (isCorrect) {
                        optBg = "rgba(147, 250, 165, 0.25)";
                        optBorder = "2px solid #2e7d32";
                        optIcon = <CheckCircle size={18} color="#2e7d32" style={{ marginLeft: "auto" }} />;
                      } else if (isSelected) {
                        optBg = "rgba(255, 179, 176, 0.25)";
                        optBorder = "2px solid var(--color-error)";
                        optIcon = <XCircle size={18} color="var(--color-error)" style={{ marginLeft: "auto" }} />;
                      }
                    }

                    return (
                      <motion.div
                        key={oIdx}
                        onClick={() => handleOptionSelect(oIdx)}
                        whileHover={!isAnswered ? { scale: 1.02, x: 4 } : {}}
                        whileTap={!isAnswered ? { scale: 0.98 } : {}}
                        style={{
                          padding: "16px 20px",
                          borderRadius: "var(--radius-md)",
                          background: optBg,
                          border: optBorder,
                          cursor: isAnswered ? "default" : "pointer",
                          display: "flex",
                          alignItems: "center",
                          fontFamily: "var(--font-body)",
                          fontWeight: "500",
                          fontSize: "15px",
                          color: "var(--color-on-surface)",
                          transition: "background 0.2s, border-color 0.2s"
                        }}
                      >
                        <span style={{ 
                          width: "28px", 
                          height: "28px", 
                          borderRadius: "50%", 
                          backgroundColor: "rgba(140,112,111,0.08)", 
                          display: "flex", 
                          alignItems: "center", 
                          justifyContent: "center",
                          marginRight: "12px",
                          fontSize: "13px",
                          fontWeight: "700",
                          color: "var(--color-outline)"
                        }}>
                          {String.fromCharCode(65 + oIdx)}
                        </span>
                        {opt}
                        {optIcon}
                      </motion.div>
                    );
                  })}
                </div>

                {/* Facts and Next steps */}
                {isAnswered && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                      padding: "16px",
                      borderRadius: "var(--radius-sm)",
                      backgroundColor: "var(--color-surface-container-low)",
                      borderLeft: "4px solid var(--color-primary)",
                      marginBottom: "24px",
                      fontSize: "14px",
                      fontFamily: "var(--font-body)",
                      color: "var(--color-on-surface-variant)"
                    }}
                  >
                    <strong>Fact:</strong> {quizQuestions[currentIdx].funFact}
                  </motion.div>
                )}

                {/* Submissions & Next Buttons */}
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  {!isAnswered ? (
                    <button
                      onClick={handleSubmitAnswer}
                      disabled={selectedOpt === null}
                      className="btn-primary"
                      style={{ opacity: selectedOpt === null ? 0.6 : 1 }}
                    >
                      Submit Answer
                    </button>
                  ) : (
                    <button
                      onClick={handleNextQuestion}
                      className="btn-secondary"
                    >
                      {currentIdx + 1 === quizQuestions.length ? "Finish Quiz" : "Next Question"}
                    </button>
                  )}
                </div>
              </motion.div>
            ) : (
              /* Finish Screen */
              <motion.div
                key="finish-screen"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" }}
              >
                <div style={{
                  width: "80px",
                  height: "80px",
                  borderRadius: "50%",
                  backgroundColor: "rgba(253, 215, 59, 0.15)",
                  color: "var(--color-secondary)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "var(--shadow-sm)"
                }}>
                  <Award size={44} />
                </div>

                <div>
                  <span className="text-label-md" style={{ color: "var(--color-outline)", fontSize: "12px" }}>YOUR RESULTS</span>
                  <h3 className="text-display-lg" style={{ fontSize: "36px", marginTop: "4px", color: "var(--color-on-surface)" }}>
                    {getRankBadge().title}
                  </h3>
                  <p className="text-body-md" style={{ color: "var(--color-on-surface-variant)", marginTop: "8px", maxWidth: "440px" }}>
                    {getRankBadge().text}
                  </p>
                </div>

                {/* Score capsule */}
                <div style={{
                  display: "inline-flex",
                  padding: "8px 20px",
                  borderRadius: "var(--radius-full)",
                  backgroundColor: "var(--color-surface-container-highest)",
                  fontSize: "18px",
                  fontWeight: "700",
                  fontFamily: "var(--font-display)",
                  color: "var(--color-primary)"
                }}>
                  Score: {score} / {quizQuestions.length}
                </div>

                <button
                  onClick={handleRestartQuiz}
                  className="btn-ghost"
                  style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "10px" }}
                >
                  <RotateCcw size={16} /> Try Again
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
